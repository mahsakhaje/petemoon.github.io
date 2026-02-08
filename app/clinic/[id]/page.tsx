import Link from 'next/link';
import { clinics } from '@/data/mockData';
import { notFound } from 'next/navigation';

export default async function ClinicDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const clinic = clinics.find((c) => c.id === parseInt(id));

  if (!clinic) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-64">
        <img src={clinic.image} alt={clinic.name} className="w-full h-full object-cover" />
        <Link href="/clinic" className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        {clinic.emergency && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-medium shadow-lg">
            اورژانس 24 ساعته
          </div>
        )}
      </div>

      <div className="px-6 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{clinic.name}</h1>
          <div className="flex items-center">
            <div className="flex items-center text-orange-500 ml-4">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="mr-1 font-bold">{clinic.rating}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="text-sm">{clinic.distance}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2">درباره</h2>
          <p className="text-gray-600 leading-relaxed">{clinic.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-3">خدمات</h2>
          <div className="space-y-2">
            {clinic.services.map((service, index) => (
              <div key={index} className="flex items-center bg-navy-50 rounded-lg p-3">
                <svg className="w-5 h-5 text-navy-600 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-3">پزشکان</h2>
          <div className="space-y-2">
            {clinic.doctors.map((doctor, index) => (
              <div key={index} className="flex items-center bg-white rounded-lg p-3 border border-gray-200">
                <div className="w-10 h-10 bg-navy-100 rounded-full flex items-center justify-center ml-3">
                  <svg className="w-6 h-6 text-navy-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">{doctor}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">اطلاعات تماس</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-gray-400 ml-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="text-gray-600 text-sm">{clinic.address}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-gray-600 text-sm">{clinic.phone}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-600 text-sm">{clinic.hours}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <button className="bg-orange-500 text-white rounded-xl py-3 font-medium hover:bg-orange-600 transition-colors">
            رزرو نوبت
          </button>
          <button className="bg-navy-700 text-white rounded-xl py-3 font-medium hover:bg-navy-800 transition-colors">
            تماس
          </button>
        </div>
      </div>
    </div>
  );
}
