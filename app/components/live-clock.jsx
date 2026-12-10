'use client';

import { useEffect, useState } from 'react';

export default function LiveClock({ className = '', withSeconds = false }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        ...(withSeconds ? { second: '2-digit' } : {}),
        hour12: false,
      }).format(new Date());

    setTime(format());
    const interval = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(interval);
  }, [withSeconds]);

  return (
    <span className={className} suppressHydrationWarning>
      {time || '--:--'}
    </span>
  );
}
