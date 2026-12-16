'use strict';

const vscode = require('vscode');
const { BuddyController } = require('./buddy');
const { CHARACTERS } = require('./characters');
const customCharm = require('./customCharm');

function activate(context) {
  let customCharms = [];
  const allCharacters = () => [...CHARACTERS, ...customCharms];

  const channel = vscode.window.createOutputChannel('Marvel Buddy');
  context.subscriptions.push(channel);
  customCharm.setLogger((message) => {
    channel.appendLine(`${new Date().toLocaleTimeString()} ${message}`);
  });

  const buddy = new BuddyController(context, allCharacters);

  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 1000);
  status.command = 'marvelBuddy.changeCharacter';
  context.subscriptions.push(status);

  function refreshStatus() {
    const charm = buddy.character();
    if (buddy.settings.enabled && !buddy.hidden && charm) {
      status.text = `${charm.emoji} ${charm.name}`;
      status.tooltip = 'Marvel Buddy — click to change charm';
      status.show();
    } else {
      status.hide();
    }
  }

  buddy.onChanged = refreshStatus;

  async function loadCustom() {
    try {
      customCharms = await customCharm.listCustom(context);
    } catch (err) {
      channel.appendLine(`loadCustom failed: ${err}`);
      vscode.window.showWarningMessage('Marvel Buddy: custom charms could not be loaded — see "Marvel Buddy" output channel.');
    }
    buddy.refresh();
  }

  function register(id, run) {
    context.subscriptions.push(vscode.commands.registerCommand(id, run));
  }

  register('marvelBuddy.toggle', async () => {
    const cfg = vscode.workspace.getConfiguration('marvelBuddy');
    await cfg.update('enabled', !buddy.settings.enabled, vscode.ConfigurationTarget.Global);
  });

  register('marvelBuddy.changeCharacter', async () => {
    await loadCustom();
    const list = allCharacters();
    const items = [
      { label: '$(add) Add custom charm from image...', description: 'SVG, PNG, JPG, GIF — sanitized & stored locally', special: 'add' },
      { label: '$(clippy) Add custom charm from clipboard', description: 'Paste an image you just copied', special: 'paste' },
      { label: 'Buddies', kind: vscode.QuickPickItemKind.Separator },
    ];
    let lastCollection = null;
    for (const charm of list) {
      if (charm.collection !== lastCollection) {
        items.push({ label: charm.collection, kind: vscode.QuickPickItemKind.Separator });
        lastCollection = charm.collection;
      }
      items.push({
        label: `${charm.emoji} ${charm.name}`,
        description: charm.description,
        characterId: charm.id,
        picked: charm.id === buddy.settings.characterId,
      });
    }
    const pick = await vscode.window.showQuickPick(items, {
      placeHolder: 'Choose your buddy',
      matchOnDescription: true,
    });
    if (!pick) {
      return;
    }
    if (pick.special === 'add') {
      await vscode.commands.executeCommand('marvelBuddy.addCustomCharm');
      return;
    }
    if (pick.special === 'paste') {
      await vscode.commands.executeCommand('marvelBuddy.addCustomCharmFromClipboard');
      return;
    }
    if (!pick.characterId) {
      return;
    }
    const cfg = vscode.workspace.getConfiguration('marvelBuddy');
    await cfg.update('character', pick.characterId, vscode.ConfigurationTarget.Global);
    if (pick.characterId.startsWith('custom:')) {
      const charm = list.find((c) => c.id === pick.characterId);
      const dims = charm && charm.dim ? ` (${charm.dim.w}×${charm.dim.h})` : '';
      vscode.window.setStatusBarMessage(`🖼️ Custom charm: ${charm ? charm.name : 'custom'}${dims}`, 4000);
    }
  });

  register('marvelBuddy.nextCharacter', async () => {
    const list = allCharacters();
    const index = list.findIndex((c) => c.id === buddy.settings.characterId);
    const next = list[(index + 1) % list.length];
    const cfg = vscode.workspace.getConfiguration('marvelBuddy');
    await cfg.update('character', next.id, vscode.ConfigurationTarget.Global);
    vscode.window.setStatusBarMessage(`${next.emoji} ${next.name}`, 2500);
  });

  register('marvelBuddy.addCustomCharm', async () => {
    const id = await customCharm.addCustom(context);
    if (id) {
      await loadCustom();
      const cfg = vscode.workspace.getConfiguration('marvelBuddy');
      await cfg.update('character', id, vscode.ConfigurationTarget.Global);
    }
  });

  register('marvelBuddy.addCustomCharmFromClipboard', async () => {
    const id = await customCharm.addFromClipboard(context);
    if (id) {
      await loadCustom();
      const cfg = vscode.workspace.getConfiguration('marvelBuddy');
      await cfg.update('character', id, vscode.ConfigurationTarget.Global);
    }
  });

  register('marvelBuddy.removeCustomCharm', async () => {
    const removed = await customCharm.removeCustom(context);
    if (removed && buddy.settings.characterId === removed) {
      const cfg = vscode.workspace.getConfiguration('marvelBuddy');
      await cfg.update('character', 'spiderman-hang', vscode.ConfigurationTarget.Global);
    }
    await loadCustom();
  });

  register('marvelBuddy.showDiagnostics', () => {
    const charm = buddy.character();
    const lines = [
      `enabled=${buddy.settings.enabled} hidden=${buddy.hidden} windowFocused=${vscode.window.state.focused}`,
      `character setting=${buddy.settings.characterId}`,
      `resolved charm=${charm ? `${charm.emoji} ${charm.name} [${charm.kind || 'builtin'}]` : 'NONE (fallback failed)'}`,
      `position=${buddy.settings.position} rope=${buddy.settings.rope} size=${buddy.settings.size}px animation=${buddy.settings.animation} speed=${buddy.settings.speed}ms`,
      `frame=${buddy.frame} cachedTypes=${buddy.types.size}`,
      `visibleEditors=${vscode.window.visibleTextEditors.length} customCharms=${customCharms.map((c) => c.id).join(', ') || 'none'}`,
    ];
    if (charm && charm.kind === 'custom') {
      lines.push(`image=${charm.dim ? `${charm.dim.w}x${charm.dim.h}` : 'unknown'} aspect=${charm.aspect}`);
      lines.push(`uri=${charm.uri.toString()}`);
      lines.push(`sway frames=${buddy.settings.position === 'topRight' ? 4 : 1} (custom topRight only)`);
    }
    lines.forEach((line) => channel.appendLine(line));
    channel.show();
  });

  register('marvelBuddy.bigger', async () => {
    const cfg = vscode.workspace.getConfiguration('marvelBuddy');
    const next = Math.min(128, buddy.settings.size + 8);
    await cfg.update('size', next, vscode.ConfigurationTarget.Global);
    vscode.window.setStatusBarMessage(`Marvel Buddy size: ${next}px`, 2000);
  });

  register('marvelBuddy.smaller', async () => {
    const cfg = vscode.workspace.getConfiguration('marvelBuddy');
    const next = Math.max(16, buddy.settings.size - 8);
    await cfg.update('size', next, vscode.ConfigurationTarget.Global);
    vscode.window.setStatusBarMessage(`Marvel Buddy size: ${next}px`, 2000);
  });

  register('marvelBuddy.hide', () => {
    buddy.setHidden(true);
    vscode.window.setStatusBarMessage(
      'Marvel Buddy hidden (screen-share safe) — "Marvel Buddy: Show" to bring him back',
      6000
    );
  });

  register('marvelBuddy.show', () => {
    buddy.setHidden(false);
  });

  buddy.apply();
  buddy.updateTimer();
  refreshStatus();
  context.subscriptions.push(buddy);
  loadCustom();
}

function deactivate() {}

module.exports = { activate, deactivate };
