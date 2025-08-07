import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { questionsData, chapters } from '@/lib/seedData';

// ページの見た目を整えるためのコンポーネント
const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-gray-50">
    <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-8">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 p-4 bg-white rounded-lg shadow-md w-full text-center">
        情報処理技術概論 一問一答
      </h1>
    </div>
    <div className="w-full max-w-5xl bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg">
      {children}
    </div>

  </main>
);

export default async function HomePage() {
  // DBにデータがあるか確認し、なければSeedingする
  const { data, error } = await supabase
    .from('questions')
    .select('id')
    .limit(1);

  if (!data || data.length === 0) {
    console.log('No data found. Seeding database...');
    await supabase.from('questions').insert(questionsData);
  }

  return (
    <MainLayout>
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-700">章を選択してください</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapters.map((chapter, index) => (
          <Link
            href={`/quiz/${encodeURIComponent(chapter)}`}
            key={index}
            className="block p-4 bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-600 transition-colors duration-200 ease-in-out text-center"
          >
            {chapter}
          </Link>
        ))}
      </div>
    </MainLayout>
  );
}