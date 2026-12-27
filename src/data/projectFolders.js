import { closeSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { allProjects, getProjectImages } from './projects';

export const kinds = ['Apps', 'Websites', 'Backend', 'AI & games'];

const kindOf = {
  1: 'Apps', 2: 'Apps', 3: 'Apps', 7: 'Apps', 15: 'Apps', 19: 'Apps', 20: 'Apps',
  4: 'Websites', 5: 'Websites', 6: 'Websites', 8: 'Websites', 9: 'Websites', 10: 'Websites', 11: 'Websites', 13: 'Websites',
  12: 'Backend', 14: 'Backend', 16: 'Backend', 21: 'Backend',
  17: 'AI & games', 18: 'AI & games',
};

const techNames = {
  next: 'Next.js',
  nestjs: 'NestJS',
  tailwind: 'Tailwind CSS',
  express: 'Express',
  'express.js': 'Express',
  mongodb: 'MongoDB',
  postgresql: 'PostgreSQL',
  websocket: 'WebSocket',
  localstorage: 'LocalStorage',
  yjs: 'Yjs',
  'fabric.js': 'Fabric.js',
  fastapi: 'FastAPI',
  python: 'Python',
  sqlalchemy: 'SQLAlchemy',
  pydantic: 'Pydantic',
  uvicorn: 'Uvicorn',
  pandas: 'pandas',
  'gemini api': 'Gemini API',
  langchain: 'LangChain',
  vite: 'Vite',
  ejs: 'EJS',
};
// Tags that say what a project is about rather than what it is made with
const notTech = ['dashboard', 'frontend', 'community', 'ui/ux', 'education', 'multi-agent'];

const link = (url) => (url && url !== '#' ? url : null);

/** Width and height from the first bytes of a PNG or JPEG in public/. */
function sizeOf(src) {
  const bytes = Buffer.alloc(262144);
  let length = 0;
  try {
    const file = openSync(join(process.cwd(), 'public', decodeURIComponent(src)), 'r');
    length = readSync(file, bytes, 0, bytes.length, 0);
    closeSync(file);
  } catch {
    return null;
  }
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  if (bytes.readUInt16BE(0) !== 0xffd8) return null;
  for (let at = 2; at + 9 < length; at += 2 + bytes.readUInt16BE(at + 2)) {
    const marker = bytes[at + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
  }
  return null;
}

/** Everything the projects page shows. Server only: it reads the sizes of the screenshots. */
export const projectFolders = allProjects.map((project) => ({
  id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title: project.title,
  kind: kindOf[project.id] ?? 'Apps',
  summary: project.description,
  about: project.detailedDescription,
  features: project.features.slice(0, 6),
  tech: project.tech.filter((name) => !notTech.includes(name)).map((name) => techNames[name.toLowerCase()] ?? name),
  live: link(project.demoUrl),
  code: link(project.codeUrl),
  shots: getProjectImages(project).map((src) => {
    const [width, height] = sizeOf(src) ?? [1600, 1000];
    return { src, width, height };
  }),
}));
