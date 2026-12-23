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
      className="inline-flex items-center justify-center gap-3 rounded-xl border border-(--color-border) px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-(--color-coral)"
    >
      {email}
      <span key={String(copied)} className="swap-in inline-flex text-(--color-coral-text)">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : 'Copy email address'}
      </span>
    </button>
  );
}
