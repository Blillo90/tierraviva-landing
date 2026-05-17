import { ToastProvider } from '@/context/ToastContext';
import AdminLayoutInner from './AdminLayoutInner';

export const metadata = {
  title: 'Admin — Tierra Viva Cerámica',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </ToastProvider>
  );
}
