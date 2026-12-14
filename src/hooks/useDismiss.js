import { useEffect } from 'react';

export default function useDismiss(ref, open, onDismiss) {
  useEffect(() => {
    if (!open) return undefined;

    const handlePointer = (event) => {
      if (!ref.current?.contains(event.target)) onDismiss('outside');
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') onDismiss('escape');
    };

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [ref, open, onDismiss]);
}
