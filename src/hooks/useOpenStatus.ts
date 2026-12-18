import { useEffect, useState } from 'react';
import { openStatus } from '../lib/hours';

type Status = { open: boolean; day: number; label: string };

/**
 * Live open/closed status in Dearborn time. Starts empty so the pre-rendered HTML
 * and the first browser render match, then fills in right after hydration.
 */
export function useOpenStatus(): Status {
  const [status, setStatus] = useState<Status>({ open: false, day: -1, label: '' });
  useEffect(() => {
    setStatus(openStatus());
    const t = window.setInterval(() => setStatus(openStatus()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  return status;
}
