"use client";

import { useState, useEffect } from "react";

export function LiveClock() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { hour12: false }));
      setDate(now.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }));
    };
    
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col text-right">
      <span className="text-sm font-mono font-bold tracking-widest text-white">{time} <span className="text-gray-500">IST</span></span>
      <span className="text-[10px] uppercase tracking-wider text-gray-400">{date}</span>
    </div>
  );
}
