import type { Metadata } from 'next';
import { DashboardRedirect } from './dashboard-redirect';

export const metadata: Metadata = { title: 'My Event - Dolend', description: 'Lihat dan kelola event Dolend.' };
export default function DashboardPage() { return <DashboardRedirect />; }
