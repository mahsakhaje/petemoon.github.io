import type { Metadata } from 'next';
import './globals.css';
import BottomNavigation from '@/components/BottomNavigation';

export const metadata: Metadata = {
  title: 'پت اپ - همراه صاحبان حیوانات خانگی',
  description: 'اپلیکیشن جامع برای صاحبان حیوانات خانگی',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-gray-50">
        <div className="max-w-md mx-auto bg-white min-h-screen pb-20">
          {children}
          <BottomNavigation />
        </div>
      </body>
    </html>
  );
}
