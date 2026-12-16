'use strict';

const CHARACTERS = [
  { id: 'spiderman-hang', name: 'Spider-Man (Hanging)', emoji: '🕷️', collection: 'Marvel', description: 'Hanging upside down on his web' },
  { id: 'spiderman-shoot', name: 'Spider-Man (Web-Shot)', emoji: '🕸️', collection: 'Marvel', description: 'Firing webs at the corner' },
  { id: 'spiderman-crouch', name: 'Spider-Man (Crouch)', emoji: '🥷', collection: 'Marvel', description: 'Crouched on the rooftop' },
  { id: 'spiderman-swing', name: 'Spider-Man (Swinging)', emoji: '💨', collection: 'Marvel', description: 'Swinging across your screen' },
  { id: 'venom', name: 'Venom', emoji: '🖤', collection: 'Marvel', description: 'Webbed up — for now' },
  { id: 'ironman', name: 'Iron Man', emoji: '🦾', collection: 'Marvel', description: 'Webbed to the corner by Spidey' },
  { id: 'hulk', name: 'Hulk', emoji: '💪', collection: 'Marvel', description: 'Webbed to the corner by Spidey' },
  { id: 'thor', name: 'Thor', emoji: '⚡', collection: 'Marvel', description: 'Webbed to the corner by Spidey' },
  { id: 'captain', name: 'Captain America', emoji: '🛡️', collection: 'Marvel', description: 'Webbed to the corner by Spidey' },
  { id: 'groot', name: 'Groot', emoji: '🌳', collection: 'Marvel', description: 'We are Groot. And webbed.' },
  { id: 'babygroot', name: 'Baby Groot', emoji: '🌱', collection: 'Marvel', description: 'Tiny, dancing, webbed' },
  { id: 'deadpool', name: 'Deadpool', emoji: '⚔️', collection: 'Marvel', description: 'Webbed (he does not mind)' },
  { id: 'drstrange', name: 'Doctor Strange', emoji: '✨', collection: 'Marvel', description: 'Cloak of Web-ation' },
  { id: 'batman', name: 'Batman', emoji: '🦇', collection: 'DC', description: 'The Dark (webbed) Knight' },
  { id: 'superman', name: 'Superman', emoji: '🦸', collection: 'DC', description: 'Even Kryptonians get webbed' },
  { id: 'wonderwoman', name: 'Wonder Woman', emoji: '⭐', collection: 'DC', description: 'Lassoed... we mean webbed' },
  { id: 'naruto', name: 'Naruto', emoji: '🍥', collection: 'Anime', description: 'Believe it! (Webbed)' },
  { id: 'pikachu', name: 'Pikachu', emoji: '⚡', collection: 'Anime', description: 'Pika-stuck-in-web' },
  { id: 'eevee', name: 'Eevee', emoji: '🦊', collection: 'Anime', description: 'Fluffy and webbed' },
  { id: 'daruma', name: 'Daruma', emoji: '🎎', collection: 'Luck & Charm', description: 'A little luck, hanging around' },
  { id: 'dreamcatcher', name: 'Dream Catcher', emoji: '🪶', collection: 'Luck & Charm', description: 'Catching good dreams, swinging gently' },
  { id: 'nazar', name: 'Nazar / Evil Eye', emoji: '🧿', collection: 'Luck & Charm', description: 'Protection, hanging by a thread' },
];

const ROPES = ['web', 'golden', 'chain', 'neon', 'none'];
const FRAME_COUNT = 3;

module.exports = { CHARACTERS, ROPES, FRAME_COUNT };
