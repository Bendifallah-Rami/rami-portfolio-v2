'use client';

import { useState } from 'react';
import { Check, Mail, Plus, Send } from 'lucide-react';

const newLine = '\r\n';

/** Tick what you need: the ticket lists it and becomes an email. */
export default function RequestTicket({ services, email }) {
  const [picked, setPicked] = useState([]);

  const toggle = (name) =>
    setPicked((names) => (names.includes(name) ? names.filter((item) => item !== name) : [...names, name]));

  const needs = picked.length
    ? ["I'm looking for help with:", ...picked.map((name) => `- ${name}`)]
    : ["I'm looking for help with "];
  const body = encodeURIComponent(['Hi Rami,', '', ...needs, '', 'About my project: ', ''].join(newLine));
  const subject = encodeURIComponent('A project for you');

  return (
    <div className="request">
      <div className="request-services">
        {services.map(({ id, title, summary, details }) => (
          <section key={id} data-service={id}>
            <h2>{title}</h2>
            <p>{summary}</p>
            <div role="group" aria-label={title}>
              {details.map(({ name }) => {
                const on = picked.includes(name);
                return (
                  <button key={name} type="button" aria-pressed={on} onClick={() => toggle(name)}>
                    {on ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                    {name}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <aside className="ticket" aria-label="Your request">
        <div className="ticket-paper">
          <p className="ticket-title">Your request</p>
          <ul>
            {picked.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="ticket-note" role="status">
            {picked.length
              ? `${picked.length} ${picked.length === 1 ? 'thing' : 'things'} on your list. You can explain the rest in the email.`
              : 'Tick what you need and it is listed here. Not sure yet? Just write to me.'}
          </p>
          <div className="ticket-send">
            <a href={`mailto:${email}?subject=${subject}&body=${body}`}>
              <Send aria-hidden="true" />
              Write to me
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail aria-hidden="true" />
              Open in Gmail
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
