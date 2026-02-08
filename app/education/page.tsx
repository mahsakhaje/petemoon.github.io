import Link from 'next/link';
import { educationalPosts } from '@/data/mockData';

export default function EducationPage() {
  const categories = ['همه', 'تغذیه', 'سلامت', 'آموزش', 'مراقبت', 'رفتار'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white px-6 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-2">مطالب آموزشی</h1>
        <p className="text-navy-100">یاد بگیرید چطور بهتر از پت‌تون مراقبت کنید</p>
      </div>

      {/* Category Filter */}
      <div className="px-6 py-4 bg-white border-b sticky top-0 z-10">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className="flex-shrink-0 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-orange-500 hover:text-white transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="px-6 py-6 space-y-4">
        {educationalPosts.map((post) => (
          <Link key={post.id} href={`/education/${post.id}`}>
            <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex">
                <div className="relative w-32 h-32 flex-shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="flex-1 p-4">
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{post.summary}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{post.readTime}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* Featured Tips */}
      <div className="px-6 pb-6">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-2">نکته روز 💡</h3>
          <p className="text-orange-50">
            سگ‌ها به طور متوسط روزانه باید 30-60 دقیقه ورزش کنند. این می‌تواند شامل پیاده‌روی،
            بازی یا دویدن باشد.
          </p>
        </div>
      </div>
    </div>
  );
}
