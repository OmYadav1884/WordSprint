import React, { useEffect, useState } from 'react';
import styles from './DailyStreak.module.css';

function getDateOffsetString(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().split('T')[0];
}

export default function DailyStreak() {
  const [streak, setStreak] = useState<number>(0);

  const loadStreak = () => {
    try {
      const raw = localStorage.getItem('wordCounts');
      const arr = raw ? JSON.parse(raw) : [];
      const map = new Map<string, number>();
      for (const it of arr) {
        if (it && it.date) map.set(it.date, Number(it.wordcount || 0));
      }

      let count = 0;
      for (let i = 0; i < 365; i++) {
        const date = getDateOffsetString(i);
        const wc = map.get(date) ?? 0;
        if (wc > 0) count++;
        else break;
      }

      setStreak(count);
    } catch (err) {
      console.error('Failed to compute streak', err);
      setStreak(0);
    }
  };

  useEffect(() => {
    loadStreak();
    const handler = () => loadStreak();
    window.addEventListener('wordcount:submitted', handler as EventListener);
    return () => window.removeEventListener('wordcount:submitted', handler as EventListener);
  }, []);

  return (
    <div className={styles.container} aria-live="polite">
      <div className={styles.star} aria-hidden>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 17.3l6.18 3.73-1.64-7.03L21 9.24l-7.19-.61L12 2 10.19 8.63 3 9.24l4.46 4.76L5.82 21z" fill="#e7c67a" />
        </svg>
      </div>
      <div className={styles.body}>
        <div className={styles.label}>Daily streak</div>
        <div className={styles.count}>{streak}</div>
      </div>
    </div>
  );
}
