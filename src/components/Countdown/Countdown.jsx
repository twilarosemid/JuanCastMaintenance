import { useEffect, useState } from 'react';
import './Countdown.css';

// Midnight at the start of January 2, 2027, Philippine time (GMT+8).
const END = new Date('2027-01-02T00:00:00+08:00').getTime();

export default function Countdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const left = Math.max(0, Math.floor((END - now) / 1000));
  if (!left) return <p className="done">Any moment now. Refresh the page!</p>;

  const units = [
    ['Days', Math.floor(left / 86400)],
    ['Hours', Math.floor(left / 3600) % 24],
    ['Minutes', Math.floor(left / 60) % 60],
    ['Seconds', left % 60],
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div key={label} className={label.toLowerCase()}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
