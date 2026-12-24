'use client';

import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Algiers',
  hour: '2-digit',
  minute: '2-digit',
});

const everySecond = (update) => {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
};

/** The current time in Algiers. The page is built ahead of time, so it starts as the time zone. */
export default function AlgiersTime() {
  return useSyncExternalStore(
    everySecond,
    () => format.format(new Date()),
    () => 'GMT+1'
  );
}
