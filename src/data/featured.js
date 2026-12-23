import { allProjects } from './projects';

// Screens shown on the home page wall. Only ones without real people's names, emails or phone
// numbers: check new screenshots for those before adding them here.
const shots = {
  1: [
    ['/esiflow/Screenshot%202026-04-20%20075537.png', 'maintenance requests with their urgency and status'],
    ['/esiflow/Screenshot%202026-04-20%20075522.png', 'dashboard with the most frequent issues'],
    ['/esiflow/Screenshot%202026-04-20%20081035.png', 'task board in dark mode'],
    ['/esiflow/Screenshot%202026-04-20%20075631.png', 'form to report an issue'],
    ['/esiflow/Screenshot%202026-04-20%20075606.png', 'settings'],
    ['/esiflow/Screenshot%202026-04-20%20075618.png', 'notifications'],
  ],
  2: [
    ['/fooddelivery/Screenshot%202026-04-19%20125956.png', 'menu with burgers and prices'],
    ['/fooddelivery/Screenshot%202026-04-19%20135943.png', 'order tracking'],
    ['/fooddelivery/Screenshot%202026-04-20%20080435.png', 'menu categories'],
    ['/fooddelivery/Screenshot%202026-04-20%20151030.png', 'delivery management for staff'],
    ['/fooddelivery/Screenshot%202026-04-19%20140109.png', 'shopping cart'],
    ['/fooddelivery/Screenshot%202026-04-20%20151043.png', 'menu management for staff'],
  ],
  3: [
    ['/organizers-app/1772481111681.jpg', 'overview of an event day'],
    ['/organizers-app/Screenshot%202026-04-20%20081227.png', 'agenda on a phone'],
    ['/organizers-app/Screenshot%202026-04-20%20081309.png', 'task list on a phone'],
    ['/organizers-app/Screenshot%202026-04-20%20081248.png', 'notifications on a phone'],
  ],
};

// Apps a visitor can use without an account. The others only get a link to their demo.
const openToAll = [1, 2];

const techNames = {
  next: 'Next.js',
  tailwind: 'Tailwind CSS',
  Tailwind: 'Tailwind CSS',
  express: 'Express',
  postgresql: 'PostgreSQL',
  dashboard: 'Dashboard',
};

export const projectCount = allProjects.length;

export const featuredProjects = [1, 2, 3].map((id) => {
  const project = allProjects.find((item) => item.id === id);
  return {
    ...project,
    openToAll: openToAll.includes(id),
    tech: project.tech.map((name) => techNames[name] ?? name),
    shots: shots[id].map(([src, about]) => ({ src, alt: `${project.title}: ${about}` })),
  };
});
