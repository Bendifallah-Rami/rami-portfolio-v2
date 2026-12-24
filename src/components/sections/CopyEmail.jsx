'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard blocked: leave the label alone, the address is readable and selectable.
      return;
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className="mail-address"
    >
      {email}
      <span key={String(copied)} className="swap-in inline-flex">
        <Icon aria-hidden="true" />
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : 'Copy email address'}
      </span>
    </button>
  );
}
