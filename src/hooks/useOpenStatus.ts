import { useEffect, useState } from 'react';
import { openStatus } from '../lib/hours';

export function useOpenStatus() {
  const [status, setStatus] = useState(() => openStatus());
  useEffect(() => {
    const t = window.setInterval(() => setStatus(openStatus()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  return status;
}
