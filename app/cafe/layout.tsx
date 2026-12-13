import type { ReactNode } from 'react';
import CafeShell from '@/components/CafeShell';
import { cafeStoreDemo } from '@/lib/cafe-payment';
import './cafe.css';

export default function CafeLayout({ children }: { children: ReactNode }) {
  return <CafeShell demo={cafeStoreDemo()}>{children}</CafeShell>;
}
