import React, { useEffect, useState } from 'react';
import styles from './Weeklystats.module.css';

type DayPoint = { date: string; label: string; wordcount: number | null };

function getDateOffsetString(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().split('T')[0];
}

function getLabel(offset: number, dateStr: string) {
  if (offset === 0) return 'Today';
  return new Date(dateStr).toLocaleDateString(undefined, { weekday: 'long' });
}

export default function Weeklystats() {
  const [data, setData] = useState<DayPoint[]>([]);

  const load = () => {
    try {
      const key = 'wordCounts';
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];

      const days: DayPoint[] = Array.from({ length: 7 }, (_, i) => {
        const date = getDateOffsetString(i);
        const label = getLabel(i, date);
        const found = arr.find((it: any) => it && it.date === date);
        return { date, label, wordcount: found ? Number(found.wordcount) : null };
      });

      setData(days);
    } catch (err) {
      console.error('Failed to load weekly stats', err);
      setData([]);
    }
  };

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener('wordcount:submitted', handler as EventListener);
    return () => window.removeEventListener('wordcount:submitted', handler as EventListener);
  }, []);

  const presentCounts = data.map((d) => (d.wordcount ? d.wordcount : 0)).filter((n) => n > 0);
  const max = presentCounts.length ? Math.max(...presentCounts) : 1;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>weekly writing stats</h2>
      <div className={styles.chart}>
        {data.map((d) => {
          const isEmpty = d.wordcount === null;
          const value = d.wordcount ?? 0;
          const pct = isEmpty ? 0 : Math.round((value / max) * 100);
          const width = isEmpty ? '48px' : `${Math.max(8, pct)}%`;

          return (
            <div className={styles.row} key={d.date}>
              <div className={styles.label}>{d.label}</div>
              <div className={styles.vline} aria-hidden />
              <div className={styles.barContainer}>
                <div
                  className={styles.barFill}
                  style={{ width }}
                  role="img"
                  aria-label={`${d.label}: ${isEmpty ? 'no data' : value + ' words'}`}>
                  {isEmpty ? <div className={styles.emptyBox}>ø</div> : <div className={styles.value}>{value}</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
