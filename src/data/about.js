// One text told at six lengths. A phrase shows from step `from` on, and `end` is the
// punctuation that follows it from a given step, so every step reads as finished sentences.
// "\u00a0" keeps a lone "I" on the same line as its verb.
export const aboutStory = [
  { from: 0, text: 'I’m Rami', end: { 0: '.', 1: ',' } },
  { from: 1, text: 'a computer science student at ESI Algiers', end: { 1: '.' } },
  { from: 0, text: 'I\u00a0build backends', end: { 0: '.', 2: '' } },
  { from: 4, text: 'with Node.js and PostgreSQL', end: { 4: ',' } },
  { from: 2, text: 'and the interfaces on top of them', end: { 2: '.', 4: '' } },
  { from: 4, text: 'with Next.js', end: { 4: '.' } },
  { from: 3, text: 'I\u00a0also' },
  { from: 3, text: 'train other students', href: '/training' },
  { from: 3, text: 'in C, Pascal, React and Node.js', end: { 3: '.' } },
  { from: 5, text: 'Outside of that, I\u00a0contribute to' },
  { from: 5, text: 'open source', href: 'https://github.com/Bendifallah-Rami' },
  { from: 5, text: 'and keep learning whatever I\u00a0don’t know yet', end: { 5: '.' } },
];

// The first half of the title, per step: "A LITTLE BIT" + "ABOUT ME"
export const aboutLeads = [
  'A LITTLE BIT',
  'A LITTLE BIT',
  'A BIT MORE',
  'A BIT MORE',
  'A LOT MORE',
  'A LOT MORE',
];
