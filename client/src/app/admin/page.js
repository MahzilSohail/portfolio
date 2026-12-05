import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { fetchServerApi } from '@/services/api';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin CMS Dashboard'
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  let user = null;
  try {
    const res = await fetchServerApi('/api/auth/me', {
      headers: cookieHeader ? { cookie: cookieHeader } : {}
    });
    if (res.ok) {
      const data = await res.json();
      user = data.user;
    }
  } catch {
    user = null;
  }

  if (!user) {
    redirect('/admin/login');
  }

  return (
    <AdminDashboard
      adminUser={{
        name: user.name || 'Mahzil Sohail',
        email: user.email
      }}
    />
  );
}
