"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const TOAST_MS = 1800;

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), TOAST_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
  }

  return (
    <>
      <button className="btn btn-primary" type="button" onClick={copy}>
        Copy
      </button>
      {mounted &&
        createPortal(
          <div className={copied ? "toast show" : "toast"} role="status">
            {copied && "Email copied"}
          </div>,
          document.body,
        )}
    </>
  );
}
