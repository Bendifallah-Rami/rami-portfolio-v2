import { trainingItems } from './training';

// One small exercise per training, in the order of trainingItems. "___" is the gap. Each wrong
// option carries the hint a trainer would give; `why` explains the right one.
const exercises = [
  {
    id: 'pascal',
    topic: 'Pascal',
    ask: 'Say hello three times. Which word is missing?',
    code: ['for i := 1 to 3 ___', "  writeln('Hello ESI');"],
    answer: 'do',
    options: {
      then: '“then” belongs to an if. Think of what a loop says.',
      do: null,
      begin: '“begin” groups several lines. One word still comes before it.',
    },
    why: 'A Pascal loop always says “do” before the work it repeats.',
  },
  {
    id: 'react',
    topic: 'React',
    ask: 'The button has to remember its count. How?',
    code: ['const [likes, setLikes] =', '  ___(0);'],
    answer: 'useState',
    options: {
      useEffect: '“useEffect” reacts to a change. Here you need to remember a value.',
      useRef: '“useRef” remembers too, but the screen does not update when it changes.',
      useState: null,
    },
    why: 'State is a value React remembers, and it redraws when it changes. Try the button.',
  },
  {
    id: 'node',
    topic: 'Node.js',
    ask: 'A browser opens /hi. Which method answers it?',
    code: ["app.___('/hi', (req, res) => {", "  res.send('Hi there!');", '});'],
    answer: 'get',
    options: {
      get: null,
      post: '“post” is for sending data. Opening a page only asks for something.',
      delete: 'That would answer a request to remove something.',
    },
    why: 'Opening an address sends a GET request, so the route has to be a “get”.',
  },
  {
    id: 'web',
    topic: 'HTML & CSS',
    ask: 'Put the box right in the middle.',
    code: ['.page { display: grid;', '  place-items: ___; }'],
    answer: 'center',
    options: {
      middle: 'Good guess, but CSS has no “middle” here.',
      center: null,
      stretch: '“stretch” makes the box fill the page instead.',
    },
    why: 'One line centres it both ways. No margins to calculate.',
  },
  {
    id: 'ai',
    topic: 'AI',
    ask: 'Which prompt gets you a page you can use?',
    code: ['Build a website for', '___'],
    answer: 'a pizza shop, with a menu',
    options: {
      'my business': 'Which business? The AI would have to guess.',
      'something modern': 'Modern means something different to everyone. Say what you need.',
      'a pizza shop, with a menu': null,
    },
    why: 'Say what it is and what it must contain. The AI fills in the rest.',
  },
  {
    id: 'c',
    topic: 'C',
    ask: 'Print the first grade.',
    code: ['int grades[] = {12, 15, 18};', 'printf("%d", grades[___]);'],
    answer: '0',
    options: {
      1: 'That prints 15, the second grade.',
      0: null,
      3: 'There is no grades[3]. Reading past the end is a classic C bug.',
    },
    order: ['1', '0', '3'],
    why: 'Arrays in C start counting at 0.',
  },
  {
    id: 'nextjs',
    topic: 'Next.js',
    ask: 'React warns about this list. Fix it.',
    code: ['{students.map((s) => (', '  <li ___={s.id}>{s.name}</li>', '))}'],
    answer: 'key',
    options: {
      key: null,
      id: '“id” ends up on the page, but React does not use it to follow the items.',
      ref: '“ref” gives you the element itself. React needs a way to tell items apart.',
    },
    why: 'With a key, React knows which item is which when the list changes.',
  },
];

export const lessons = exercises.map(({ order, options, ...exercise }, index) => ({
  ...exercise,
  // Number-like names would otherwise be sorted by JavaScript
  options: (order ?? Object.keys(options)).map((name) => ({ name, hint: options[name] })),
  title: trainingItems[index].title,
  description: trainingItems[index].description,
}));
