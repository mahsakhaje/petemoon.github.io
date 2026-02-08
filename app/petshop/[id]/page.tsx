import Link from 'next/link';
import { petShops } from '@/data/mockData';
import { notFound } from 'next/navigation';

export default async function PetShopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const shop = petShops.find((s) => s.id === parseInt(id));

  if (!shop) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-64">
        <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
        <Link href="/petshop" className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>

      <div className="px-6 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{shop.name}</h1>
          <div className="flex items-center">
            <div className="flex items-center text-orange-500">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="mr-1 font-bold">{shop.rating}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2">درباره</h2>
          <p className="text-gray-600 leading-relaxed">{shop.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-3">دسته‌بندی محصولات</h2>
          <div className="grid grid-cols-2 gap-3">
            {shop.products.map((product, index) => (
              <div key={index} className="bg-navy-50 rounded-lg p-3 text-sm text-gray-700">{product}</div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">اطلاعات تماس</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <span className="text-gray-600 text-sm">{shop.address}</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-600 text-sm">{shop.phone}</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-orange-500 text-white rounded-xl py-3 font-medium hover:bg-orange-600 transition-colors">
          سفارش آنلاین
        </button>
      </div>
    </div>
  );
}
