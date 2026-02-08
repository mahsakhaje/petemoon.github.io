import Link from 'next/link';
import { educationalPosts } from '@/data/mockData';
import { notFound } from 'next/navigation';

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = educationalPosts.find((p) => p.id === parseInt(id));

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-64">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <Link
          href="/education"
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          {article.category}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Meta Info */}
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{article.readTime}</span>
          <span className="mx-2">•</span>
          <span>{article.date}</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{article.title}</h1>

        {/* Summary */}
        <div className="bg-navy-50 border-r-4 border-navy-600 p-4 rounded-lg mb-6">
          <p className="text-gray-700 leading-relaxed">{article.summary}</p>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">{article.content}</p>
          
          <h3 className="text-lg font-bold text-gray-800 mb-3 mt-6">نکات مهم:</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start">
              <svg className="w-5 h-5 text-orange-500 ml-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700">همیشه با دامپزشک مشورت کنید قبل از تغییر رژیم غذایی یا برنامه درمانی</span>
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-orange-500 ml-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700">هر حیوان خانگی نیازهای منحصر به فرد خود را دارد</span>
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-orange-500 ml-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700">صبر و پایداری کلید موفقیت در آموزش و مراقبت است</span>
            </li>
          </ul>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-orange-800">
              💡 <strong>نکته:</strong> برای اطلاعات بیشتر و مشاوره تخصصی، با دامپزشک خود مشورت کنید.
            </p>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">مقالات مرتبط</h3>
          <div className="space-y-3">
            {educationalPosts
              .filter((p) => p.id !== article.id && p.category === article.category)
              .slice(0, 3)
              .map((related) => (
                <Link key={related.id} href={`/education/${related.id}`}>
                  <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-medium text-gray-800 mb-1">{related.title}</h4>
                    <p className="text-sm text-gray-600">{related.readTime}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 mb-4">
          <Link
            href="/clinic"
            className="block bg-navy-700 text-white text-center rounded-xl py-4 font-medium hover:bg-navy-800 transition-colors"
          >
            رزرو ویزیت با دامپزشک
          </Link>
        </div>
      </div>
    </div>
  );
}
