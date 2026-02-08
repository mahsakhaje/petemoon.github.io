'use client';

import Link from 'next/link';

export default function ProfilePage() {
  const user = {
    name: 'علی احمدی',
    email: 'ali.ahmadi@example.com',
    phone: '0912-345-6789',
    avatar: '',
    memberSince: '1402/05/10',
  };

  const pets = [
    { name: 'ماکس', type: '🐕 سگ', age: '3 ساله' },
    { name: 'میلو', type: '🐈 گربه', age: '2 ساله' },
  ];

  const stats = [
    { label: 'ویزیت‌های انجام شده', value: '12' },
    { label: 'واکسن‌های تزریق شده', value: '8' },
    { label: 'بازدیدها', value: '45' },
  ];

  const menuItems = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      label: 'ویرایش پروفایل',
      link: '#',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      label: 'علاقه‌مندی‌ها',
      link: '#',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: 'تاریخچه',
      link: '#',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      label: 'اعلان‌ها',
      link: '#',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'تنظیمات',
      link: '#',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: 'راهنما و پشتیبانی',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Profile */}
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white px-6 pt-8 pb-12">
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-2xl font-bold ml-4">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-bold mb-1">{user.name}</h1>
            <p className="text-navy-100 text-sm">{user.email}</p>
            <p className="text-navy-200 text-xs mt-1">عضویت از {user.memberSince}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-xs text-navy-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* My Pets */}
      <div className="px-6 -mt-6 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-800">حیوانات خانگی من</h2>
            <Link href="/health" className="text-orange-500 text-sm font-medium">
              مشاهده همه
            </Link>
          </div>
          <div className="space-y-2">
            {pets.map((pet, index) => (
              <div key={index} className="flex items-center bg-gray-50 rounded-lg p-3">
                <span className="text-2xl ml-3">{pet.type.split(' ')[0]}</span>
                <div>
                  <p className="font-medium text-gray-800">{pet.name}</p>
                  <p className="text-sm text-gray-600">{pet.type.split(' ')[1]} • {pet.age}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {menuItems.map((item, index) => (
            <Link key={index} href={item.link}>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b last:border-b-0">
                <div className="flex items-center">
                  <div className="text-gray-600 ml-4">{item.icon}</div>
                  <span className="text-gray-800 font-medium">{item.label}</span>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full mt-6 bg-red-50 text-red-600 rounded-xl py-4 font-medium hover:bg-red-100 transition-colors">
          خروج از حساب کاربری
        </button>

        {/* Version */}
        <p className="text-center text-gray-400 text-xs mt-4">نسخه 1.0.0</p>
      </div>
    </div>
  );
}
