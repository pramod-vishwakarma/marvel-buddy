'use strict';

const vscode = require('vscode');

const RASTER = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp']);
const RASTER_LIMIT = 4 * 1024 * 1024;
const SVG_LIMIT = 2 * 1024 * 1024;

const SVG_BLOCKED = [
  /<script[\s>]/i,
  /on[a-z]+\s*=/i,
  /javascript\s*:/i,
  /<foreignobject[\s>]/i,
  /<!DOCTYPE/i,
  /<!ENTITY/i,
  /<embed[\s>]/i,
  /<image[\s>]/i,
  /\ssrc\s*=/i,
  /(?:xlink:)?href\s*=\s*(?!#|["']#)/i,
];

let log = () => {};

function setLogger(fn) {
  log = typeof fn === 'function' ? fn : () => {};
}

function extOf(name) {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot).toLowerCase();
}

function storageDir(context) {
  return vscode.Uri.joinPath(context.globalStorageUri, 'charms');
}

function magicOk(bytes) {
  if (bytes.length < 12) {
    return false;
  }
  const png = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const gif = bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46;
  const bmp = bytes[0] === 0x42 && bytes[1] === 0x4d;
  const webp =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;
  return png || jpg || gif || webp || bmp;
}

function svgOk(text) {
  return !SVG_BLOCKED.some((pattern) => pattern.test(text));
}

function dimensions(bytes, ext) {
  try {
    if (ext === '.png' && bytes.length > 24) {
      return { w: (bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19], h: (bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23] };
    }
    if (ext === '.gif' && bytes.length > 10) {
      return { w: bytes[6] | (bytes[7] << 8), h: bytes[8] | (bytes[9] << 8) };
    }
    if (ext === '.bmp' && bytes.length > 26) {
      return { w: bytes[18] | (bytes[19] << 8) | (bytes[20] << 16), h: bytes[22] | (bytes[23] << 8) | (bytes[24] << 16) };
    }
    if (ext === '.webp' && bytes.length > 30) {
      const tag = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
      if (tag === 'VP8X') {
        return { w: 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16)), h: 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16)) };
      }
      if (tag === 'VP8 ' && bytes.length > 30) {
        return { w: bytes[26] | (bytes[27] << 8) & 0x3fff, h: bytes[28] | (bytes[29] << 8) };
      }
    }
    if (ext === '.jpg' || ext === '.jpeg') {
      let i = 2;
      while (i + 9 < bytes.length) {
        if (bytes[i] !== 0xff) {
          i += 1;
          continue;
        }
        const marker = bytes[i + 1];
        const len = (bytes[i + 2] << 8) | bytes[i + 3];
        const sof = (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc);
        if (sof) {
          return { h: (bytes[i + 5] << 8) | bytes[i + 6], w: (bytes[i + 7] << 8) | bytes[i + 8] };
        }
        i += 2 + len;
      }
    }
  } catch (err) {
    void err;
  }
  return undefined;
}

function svgViewBox(text) {
  const m = /viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i.exec(text);
  if (m) {
    return { w: parseFloat(m[1]), h: parseFloat(m[2]) };
  }
  return undefined;
}

async function readCustomMeta(context, name) {
  const uri = vscode.Uri.joinPath(storageDir(context), name);
  const ext = extOf(name);
  const bytes = await vscode.workspace.fs.readFile(uri);
  let dim;
  if (ext === '.svg') {
    dim = svgViewBox(Buffer.from(bytes).toString('utf8'));
  } else {
    dim = dimensions(bytes, ext);
  }
  const aspect = dim && dim.w > 0 && dim.h > 0 ? dim.h / dim.w : 0.75;
  return {
    id: `custom:${name}`,
    kind: 'custom',
    name: name.replace(/\.[^.]+$/, ''),
    emoji: '🖼️',
    collection: 'Custom',
    description: 'Your own charm',
    uri,
    aspect: Math.min(3, Math.max(0.2, aspect)),
    dim: dim && dim.w > 0 ? { w: Math.round(dim.w), h: Math.round(dim.h) } : undefined,
  };
}

async function listCustom(context) {
  const dir = storageDir(context);
  let entries;
  try {
    entries = await vscode.workspace.fs.readDirectory(dir);
  } catch (err) {
    return [];
  }
  const charms = [];
  for (const [name, type] of entries) {
    if (type !== vscode.FileType.File) {
      continue;
    }
    const ext = extOf(name);
    if (!RASTER.has(ext) && ext !== '.svg') {
      continue;
    }
    try {
      charms.push(await readCustomMeta(context, name));
    } catch (err) {
      log(`listCustom: could not read "${name}": ${err}`);
    }
  }
  return charms;
}

function sanitizeName(name, ext) {
  let safe = (name || 'charm').replace(/\.[^.]*$/, '').replace(/[^a-zA-Z0-9._-]/g, '_');
  if (safe.length > 40) {
    safe = safe.slice(0, 40);
  }
  return `${safe}${ext}`;
}

async function storeCustom(context, source, originalName, forceExt) {
  const bytes = await vscode.workspace.fs.readFile(source);
  const ext = forceExt || extOf(originalName);
  if (ext === '.svg') {
    if (bytes.length > SVG_LIMIT) {
      vscode.window.showErrorMessage('Marvel Buddy: SVG is larger than 2 MB.');
      return undefined;
    }
    const text = Buffer.from(bytes).toString('utf8');
    if (!svgOk(text)) {
      vscode.window.showErrorMessage(
        'Marvel Buddy: this SVG is blocked for security (scripts, event handlers, or external references). Please use a clean static SVG.'
      );
      return undefined;
    }
  } else {
    if (!RASTER.has(ext)) {
      vscode.window.showErrorMessage('Marvel Buddy: only SVG, PNG, JPG, GIF, WEBP and BMP are supported.');
      return undefined;
    }
    if (bytes.length > RASTER_LIMIT) {
      vscode.window.showErrorMessage('Marvel Buddy: image is larger than 4 MB.');
      return undefined;
    }
    if (!magicOk(bytes)) {
      vscode.window.showErrorMessage('Marvel Buddy: file does not look like a real image (rejected for security).');
      return undefined;
    }
  }
  const dir = storageDir(context);
  await vscode.workspace.fs.createDirectory(dir);
  const target = vscode.Uri.joinPath(dir, sanitizeName(originalName, ext));
  await vscode.workspace.fs.copy(source, target, { overwrite: true });
  const base = target.path.split('/').pop().replace(/\.[^.]+$/, '');
  vscode.window.showInformationMessage(`Marvel Buddy: added "${base}" as a custom charm.`);
  return `custom:${target.path.split('/').pop()}`;
}

async function addCustom(context) {
  const picks = await vscode.window.showOpenDialog({
    canSelectMany: false,
    openLabel: 'Add Charm',
    filters: {
      'Images': ['svg', 'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp'],
    },
  });
  if (!picks || picks.length === 0) {
    return undefined;
  }
  const source = picks[0];
  const name = source.path.split('/').pop() || 'charm';
  return storeCustom(context, source, name, undefined);
}

async function addFromClipboard(context) {
  const readImage = vscode.env.clipboard && vscode.env.clipboard.readImage;
  if (!readImage) {
    vscode.window.showErrorMessage('Marvel Buddy: clipboard images are not supported on this platform.');
    return undefined;
  }
  let image;
  try {
    image = await readImage.call(vscode.env.clipboard);
  } catch (err) {
    image = undefined;
  }
  if (!image) {
    vscode.window.showErrorMessage('Marvel Buddy: no image found on the clipboard.');
    return undefined;
  }
  const name = `clipboard-${Date.now()}.png`;
  return storeCustom(context, image, name, '.png');
}

async function removeCustom(context) {
  const custom = await listCustom(context);
  if (custom.length === 0) {
    vscode.window.showInformationMessage('Marvel Buddy: no custom charms to remove.');
    return undefined;
  }
  const pick = await vscode.window.showQuickPick(
    custom.map((charm) => ({ label: `${charm.emoji} ${charm.name}`, charm })),
    { placeHolder: 'Which custom charm should be deleted?' }
  );
  if (!pick) {
    return undefined;
  }
  await vscode.workspace.fs.delete(pick.charm.uri);
  vscode.window.showInformationMessage(`Marvel Buddy: removed "${pick.charm.name}".`);
  return pick.charm.id;
}

module.exports = { addCustom, addFromClipboard, removeCustom, listCustom, setLogger };
