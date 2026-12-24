import { projectFolders } from './projectFolders';

// What the projects show, in words taken from their own descriptions. Server only, like the folders.
const claims = [
  {
    id: 'esi-flow',
    claim: 'Everyone sees only their part',
    text: 'In ESI Flow, admins, technicians and users each have their own access.',
  },
  {
    id: 'drawly',
    claim: 'Many people, one board',
    text: 'Drawly lets people draw together in real time without overwriting each other.',
  },
  {
    id: 'rihla-voyages',
    claim: 'From the page to the database',
    text: 'Rihla Voyages is a travel agency with a Next.js site, a NestJS backend and PostgreSQL.',
  },
  {
    id: 'food-delivery-backend-api',
    claim: 'Code you can read',
    text: 'The Food Delivery API tracks orders in real time and limits requests. Its code is public.',
  },
];

export const proof = claims.map((item) => {
  const { title, live, code, shots } = projectFolders.find(({ id }) => id === item.id);
  return { ...item, title, live, code, shot: shots[0] };
});
