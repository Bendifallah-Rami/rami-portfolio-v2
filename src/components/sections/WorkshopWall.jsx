import Image from 'next/image';
import { ImagePlus } from 'lucide-react';

const inDevelopment = process.env.NODE_ENV === 'development';

/**
 * One picture per workshop, side by side. The chosen one opens wide. While developing, a workshop
 * without a photo says which file to add; visitors only ever see its topic.
 */
export default function WorkshopWall({ lessons, photos, active, onOpen }) {
  if (!inDevelopment && !lessons.some(({ id }) => photos[id])) return null;

  return (
    <div className="class-wall">
      {lessons.map(({ id, topic, title }, index) => (
        // The topic buttons do the same for keyboards and screen readers
        <figure key={id} data-on={index === active} onClick={() => onOpen(index)}>
          {photos[id]?.slice(0, 3).map((src, number) => (
            <span key={src} className="class-photo">
              <Image
                src={src}
                alt={number === 0 ? `Rami teaching: ${title}` : ''}
                fill
                sizes="(max-width: 767px) 80vw, 60vw"
              />
            </span>
          ))}
          {!photos[id] && inDevelopment && (
            <span className="class-slot">
              <ImagePlus aria-hidden="true" />
              Add your photo: public/workshops/{id}.jpg
            </span>
          )}
          <figcaption>{topic}</figcaption>
        </figure>
      ))}
    </div>
  );
}
