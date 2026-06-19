import React, { useState } from "react";
import styles from "./WordCountInput.module.css";

export default function WordCountInput() {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Don't submit empty values
    if (value.trim() === "") return setValue("");

    const num = Number(value);
    if (isNaN(num)) return setValue("");

    // Save to localStorage as an array of { date: 'YYYY-MM-DD', wordcount: number }
    try {
      const key = 'wordCounts';
      const today = new Date().toISOString().split('T')[0];
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];

      const idx = arr.findIndex((item: any) => item && item.date === today);
      if (idx > -1) {
        arr[idx] = { date: today, wordcount: num };
      } else {
        arr.push({ date: today, wordcount: num });
      }

      localStorage.setItem(key, JSON.stringify(arr));
      // notify listeners (e.g., Weeklystats) that a new count was submitted
      try {
        window.dispatchEvent(new CustomEvent('wordcount:submitted', { detail: { date: today, wordcount: num } }));
      } catch (e) {
        /* ignore */
      }
    } catch (err) {
      console.error('Failed to save word count', err);
    }

    console.log('Words today:', num);
    setValue("");
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="words-input">How many words did you write today?</label>
      <input
        id="words-input"
        className={styles.input}
        type="number"
        min="0"
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        placeholder="Enter word count and press Enter"
        aria-label="Words written today"
      />
    </form>
  );
}
