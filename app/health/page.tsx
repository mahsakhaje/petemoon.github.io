'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Pet {
  id: number;
  name: string;
  type: string;
  breed: string;
  age: number;
  weight: number;
  height: number;
  vaccines: { name: string; date: string }[];
}

export default function HealthPage() {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: 1,
      name: 'ماکس',
      type: 'سگ',
      breed: 'گلدن رتریور',
      age: 3,
      weight: 28,
      height: 56,
      vaccines: [
        { name: 'هاری', date: '1403/08/15' },
        { name: 'سرفه سگی', date: '1403/09/20' },
      ],
    },
  ]);

  const [showAddPet, setShowAddPet] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(pets[0] || null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white px-6 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-2">سلامت پت‌ها</h1>
        <p className="text-navy-100">مدیریت سلامت و واکسیناسیون حیوانات خانگی</p>
      </div>

      {/* Pet Selector */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-800">حیوانات خانگی من</h2>
            <button
              onClick={() => setShowAddPet(true)}
              className="text-orange-500 text-sm font-medium"
            >
              + افزودن پت
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {pets.map((pet) => (
              <button
                key={pet.id}
                onClick={() => setSelectedPet(pet)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedPet?.id === pet.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {pet.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedPet && (
        <div className="px-6 space-y-6">
          {/* Pet Info Card */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center ml-4">
                <span className="text-3xl">
                  {selectedPet.type === 'سگ' ? '🐕' : '🐈'}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedPet.name}</h2>
                <p className="text-gray-600">
                  {selectedPet.breed} • {selectedPet.age} ساله
                </p>
              </div>
            </div>
          </div>

          {/* Physical Stats */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4">مشخصات فیزیکی</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-navy-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">وزن</p>
                <p className="text-2xl font-bold text-navy-700">{selectedPet.weight} کیلو</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">قد</p>
                <p className="text-2xl font-bold text-orange-600">{selectedPet.height} سانتی</p>
              </div>
            </div>
          </div>

          {/* Vaccines */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">واکسن‌ها</h3>
              <button className="text-orange-500 text-sm font-medium">+ افزودن واکسن</button>
            </div>
            <div className="space-y-3">
              {selectedPet.vaccines.map((vaccine, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 rounded-lg p-4"
                >
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 ml-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-800">{vaccine.name}</p>
                      <p className="text-sm text-gray-500">{vaccine.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Health Status */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4">وضعیت سلامت</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">سلامت کلی</span>
                <div className="flex items-center">
                  <div className="w-32 h-2 bg-gray-200 rounded-full ml-3">
                    <div className="w-[85%] h-full bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium text-green-600">عالی</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">وزن</span>
                <div className="flex items-center">
                  <div className="w-32 h-2 bg-gray-200 rounded-full ml-3">
                    <div className="w-[70%] h-full bg-orange-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium text-orange-600">نرمال</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">تحرک</span>
                <div className="flex items-center">
                  <div className="w-32 h-2 bg-gray-200 rounded-full ml-3">
                    <div className="w-[90%] h-full bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium text-green-600">فعال</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4 pb-4">
            <Link
              href="/clinic"
              className="bg-navy-700 text-white rounded-xl py-4 text-center font-medium hover:bg-navy-800 transition-colors"
            >
              رزرو ویزیت
            </Link>
            <button className="bg-orange-500 text-white rounded-xl py-4 font-medium hover:bg-orange-600 transition-colors">
              ثبت وزن جدید
            </button>
          </div>
        </div>
      )}

      {!selectedPet && pets.length === 0 && (
        <div className="px-6 py-12 text-center">
          <div className="text-6xl mb-4">🐾</div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">هنوز پتی اضافه نکردید</h3>
          <p className="text-gray-600 mb-6">برای شروع، اولین پت خود را اضافه کنید</p>
          <button
            onClick={() => setShowAddPet(true)}
            className="bg-orange-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            افزودن پت
          </button>
        </div>
      )}
    </div>
  );
}
