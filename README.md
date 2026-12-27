# Rami Bendifallah: portfolio

My personal website: projects, services, training and contact.

**Live: https://bendifallah-rami.vercel.app**

![Home page: a split design with the interface on one side and the code behind it on the other](docs/home.png)

The home page shows one feature from two sides: what the user sees, and the code that runs it.

## Built with

Next.js 16, React 19, Tailwind CSS 4, GSAP for the animations and Lenis for smooth scrolling.

## Code structure

```
src/app/          pages: home, projects, services, training
src/components/   interface and animations
src/data/         all texts and project details
```

Content is kept apart from the interface: adding a project means editing a file in `src/data/`, not a component.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
