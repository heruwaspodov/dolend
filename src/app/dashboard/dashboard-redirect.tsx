'use client';

import { useEffect } from 'react';

export function DashboardRedirect() {
  useEffect(() => {
    window.location.replace('/dashboard/events/');
  }, []);

  return <main className="p-6 text-sm text-[#615d59]"><p role="status">Membuka My Event…</p></main>;
}
