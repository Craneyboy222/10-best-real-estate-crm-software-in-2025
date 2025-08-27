import { useState, useCallback } from 'react';

interface ClipboardHook {
  copied: boolean;
  copyToClipboard: (text: string) => void;
}

export function useClipboard(): ClipboardHook {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error('Failed to copy: ', err));
  }, []);

  return { copied, copyToClipboard };
}