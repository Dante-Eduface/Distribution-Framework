"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: string;
  onSave: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  className?: string;
  delay?: number;
}

/**
 * Direct bewerkbaar tekstveld. Slaat op via debounce (default 800ms) en flusht
 * bij blur. Synchroniseert met nieuwe prop-waardes zolang het veld geen focus
 * heeft (zodat remote updates zichtbaar worden zonder je typen te overschrijven).
 */
export default function EditableText({
  value,
  onSave,
  multiline = false,
  placeholder,
  className = "",
  delay = 800,
}: Props) {
  const [val, setVal] = useState(value);
  const focused = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  // Sync vanuit prop als het veld niet bewerkt wordt
  useEffect(() => {
    if (!focused.current) setVal(value);
  }, [value]);

  // Auto-grow voor textarea
  useEffect(() => {
    if (multiline && taRef.current) {
      taRef.current.style.height = "auto";
      taRef.current.style.height = `${taRef.current.scrollHeight}px`;
    }
  }, [val, multiline]);

  const schedule = (next: string) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (next !== value) onSave(next);
    }, delay);
  };

  const flush = () => {
    focused.current = false;
    if (timer.current) clearTimeout(timer.current);
    if (val !== value) onSave(val);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    setVal(e.target.value);
    schedule(e.target.value);
  };

  const base =
    "w-full bg-transparent outline-none resize-none placeholder:text-tdark " +
    "focus:bg-white/[0.03] rounded px-1 -mx-1 transition-colors";

  if (multiline) {
    return (
      <textarea
        ref={taRef}
        value={val}
        placeholder={placeholder}
        onChange={handleChange}
        onFocus={() => (focused.current = true)}
        onBlur={flush}
        rows={1}
        className={`${base} ${className}`}
      />
    );
  }

  return (
    <input
      type="text"
      value={val}
      placeholder={placeholder}
      onChange={handleChange}
      onFocus={() => (focused.current = true)}
      onBlur={flush}
      className={`${base} ${className}`}
    />
  );
}
