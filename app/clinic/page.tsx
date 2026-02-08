import Link from 'next/link';
import { clinics } from '@/data/mockData';

export default function ClinicsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white px-6 py-6 sticky top-0 z-10">
        <div className="flex items-center mb-4">
          <Link href="/" className="ml-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-xl font-bold">کلینیک‌های دامپزشکی</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {clinics.map((clinic) => (
          <Link key={clinic.id} href={`/clinic/${clinic.id}`}>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex">
                <div className="relative w-32 h-32 flex-shrink-0">
                  <img src={clinic.image} alt={clinic.name} className="w-full h-full object-cover" />
                  {clinic.emergency && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      اورژانس
                    </div>
                  )}
                </div>
                <div className="flex-1 p-4">
                  <h3 className="font-bold text-gray-800 mb-2">{clinic.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center text-orange-500 ml-4">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="mr-1 text-sm font-medium">{clinic.rating}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span className="text-xs">{clinic.distance}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{clinic.description}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
