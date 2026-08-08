'use client';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { MobileBottomNavigation } from '@/components/dashboard/MobileBottomNavigation';
import { useAuth } from '@/(auth)/service/auth';

export default function DashboardRootLayout({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading)
    return (
      <div className='flex min-h-screen items-center justify-center animate-pulse text-text-secondary'>
        ...
      </div>
    );

  return (
    <div dir='rtl' className='flex min-h-screen bg-white font-[Vazirmatn]'>
      <DashboardSidebar />
      <div className='flex min-h-screen flex-1 flex-col'>
        <DashboardHeader
          userName={user?.name ?? ''}
          unreadNotifications={user?.unread_notifications_count ?? 0}
        />
        <main className='flex-1 px-5 py-6 pb-24 lg:px-8 lg:pb-8'>
          {children}
        </main>
      </div>
      <MobileBottomNavigation />
    </div>
  );
}
