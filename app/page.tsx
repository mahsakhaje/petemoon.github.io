import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import { parks, clinics, petShops, boardings } from '@/data/mockData';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white px-6 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-2">سلام! 🐕🐈</h1>
        <p className="text-navy-100">امروز چه کمکی می‌تونم بهتون بکنم؟</p>
      </div>

      {/* Search Bar */}
      <div className="px-6 -mt-6 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-4 flex items-center">
          <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="جستجو در پارک‌ها، کلینیک‌ها و..."
            className="flex-1 outline-none text-gray-700"
          />
        </div>
      </div>

      {/* Parks Section */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">پارک‌های پت‌فرندلی</h2>
          <Link href="/park" className="text-orange-500 text-sm font-medium hover:text-orange-600">
            مشاهده همه
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {parks.slice(0, 2).map((park) => (
            <CategoryCard key={park.id} {...park} />
          ))}
        </div>
      </section>

      {/* Clinics Section */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">کلینیک‌های دامپزشکی</h2>
          <Link href="/clinic" className="text-orange-500 text-sm font-medium hover:text-orange-600">
            مشاهده همه
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {clinics.slice(0, 2).map((clinic) => (
            <CategoryCard key={clinic.id} {...clinic} />
          ))}
        </div>
      </section>

      {/* Pet Shops Section */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">پت‌شاپ‌ها</h2>
          <Link href="/petshop" className="text-orange-500 text-sm font-medium hover:text-orange-600">
            مشاهده همه
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {petShops.slice(0, 2).map((shop) => (
            <CategoryCard key={shop.id} {...shop} />
          ))}
        </div>
      </section>

      {/* Boarding Section */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">پانسیون‌ها</h2>
          <Link href="/boarding" className="text-orange-500 text-sm font-medium hover:text-orange-600">
            مشاهده همه
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {boardings.slice(0, 2).map((boarding) => (
            <CategoryCard key={boarding.id} {...boarding} />
          ))}
        </div>
      </section>
    </div>
  );
}
