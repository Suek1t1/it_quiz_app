import { supabase } from '@/lib/supabaseClient';
import QuizClient from '@/components/QuizClient';
import Link from 'next/link';

type Props = {
  params: {
    chapter: string;
  }
}

const MainLayout = ({ children, chapterTitle }: { children: React.ReactNode, chapterTitle: string }) => (
  <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-gray-50">
    <div className="z-10 w-full max-w-3xl items-center justify-between font-mono text-sm lg:flex mb-8">
       <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 p-4 bg-white rounded-lg shadow-md w-full text-center">
        {chapterTitle}
      </h1>
    </div>
     <div className="w-full max-w-3xl bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg">
      {children}
    </div>
  </main>
);

export default async function QuizPage({ params }: Props) {
  const chapter = decodeURIComponent(params.chapter);

  const { data: questions, error } = await supabase
    .from('questions')
    .select('id, question_text, options, correct_answer')
    .eq('chapter', chapter);

  // --- ▼▼▼ 新しいデバッグコード ▼▼▼ ---
  console.log("--- Supabaseからの最終応答 ---");
  console.log("返ってきたデータ (questions):", questions);
  console.log("返ってきたエラー (error):", error);
  console.log("--------------------------");
  // --- ▲▲▲ 新しいデバッグコード ▲▲▲ ---
    
  if (error || !questions || questions.length === 0) {
    return (
       <MainLayout chapterTitle="エラー">
        <div className="text-center">
            <p className="text-red-500 mb-4">問題の読み込みに失敗しました。</p>
            <p className="mt-1 text-sm text-gray-600">
                （デバッグ情報をターミナルで確認中...）
            </p>
            <Link href="/" className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                ホームに戻る
            </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout chapterTitle={chapter}>
      <QuizClient questions={questions} chapter={chapter} />
    </MainLayout>
  );
}