import Image from 'next/image';
import Reveal from '../motion/Reveal';
import { lessons } from '../../data/lessons';
import { trainingItems } from '../../data/training';
import './trainingSlides.css';

// Shown large on the slides of trainings without a photo
const signs = { pascal: ':=', react: '</>', node: '=>', web: '<a>', ai: '>_', c: '*p', nextjs: '[ ]' };

/** One full-screen slide per training. Each slides over the one before while scrolling. */
export default function TrainingSlides({ photos }) {
  return (
    <>
      <nav className="slides-index" aria-label="Trainings">
        {lessons.map(({ id, topic }) => (
          <a key={id} href={`#${id}`}>
            {topic}
          </a>
        ))}
      </nav>

      <div className="slides">
        {lessons.map(({ id, topic, title, description }, index) => {
          const { period, points } = trainingItems[index];
          const pictures = photos[id]?.slice(0, 3);
          return (
            <div key={id} className="slide-place">
              {/* The slide itself sticks, so links aim at this mark, which stays in place */}
              <span id={id} className="slide-mark" />
              <Reveal as="article" variant="slide" className="slide">
                <div className="slide-text">
                  <p className="slide-topic" aria-hidden="true" style={{ '--chars': topic.length }}>
                    {topic}
                  </p>
                  <h2>{title}</h2>
                  <p>{description}</p>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="slide-event">{period}</p>
                </div>

                <div className="slide-picture">
                  {pictures ? (
                    pictures.map((src, number) => (
                      <span key={src}>
                        <Image
                          src={src}
                          alt={number === 0 ? `Rami at the ${title}` : ''}
                          fill
                          sizes="(max-width: 899px) 100vw, 50vw"
                        />
                      </span>
                    ))
                  ) : (
                    <span className="slide-sign" aria-hidden="true">
                      {signs[id]}
                    </span>
                  )}
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </>
  );
}
