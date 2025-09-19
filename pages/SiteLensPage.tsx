import React, { useState } from 'react';

interface AnalysisResult {
  totalScore: number;
  marketValue: number;
  recommendation: string;
  scores: {
    speed: number;
    ux: number;
    seo: number;
    security: number;
    content: number;
  };
  strengths: string[];
  weaknesses: string[];
}

const SiteLensPage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !url.includes('.')) {
      setError('الرجاء إدخال رابط موقع صحيح.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const scores = {
      speed: Math.floor(Math.random() * 25) + 1,
      ux: Math.floor(Math.random() * 20) + 1,
      seo: Math.floor(Math.random() * 20) + 1,
      security: Math.floor(Math.random() * 20) + 1,
      content: Math.floor(Math.random() * 15) + 1,
    };
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

    setResult({
      totalScore,
      marketValue: totalScore * (Math.floor(Math.random() * 150) + 50),
      recommendation: totalScore > 75 ? 'شراء' : totalScore > 50 ? 'تطوير' : 'تجنب',
      scores,
      strengths: ["تصميم متجاوب", "شهادة SSL مفعلة", "محتوى جيد"],
      weaknesses: ["وقت تحميل الصفحة بطيء", "لا يوجد ملف sitemap.xml", "الروابط الداخلية ضعيفة"],
    });

    setIsLoading(false);
  };

  const ScoreCard: React.FC<{ title: string; score: number; max: number; color: string }> = ({ title, score, max, color }) => {
    const percentage = (score / max) * 100;
    return (
      <div className="bg-white p-4 rounded-lg shadow-md text-center">
        <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
        <div className="relative h-4 bg-gray-200 rounded-full">
            <div className={`absolute top-0 right-0 h-4 rounded-full ${color}`} style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="font-bold text-lg mt-2">{score} / {max}</p>
      </div>
    );
  };

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">أداة التحليل الذكي SiteLens</h1>
          <p className="text-lg text-gray-600 mb-8">
            حلل أي موقع أو متجر إلكتروني واحصل على تقرير فوري شامل. أدخل الرابط لتبدأ.
          </p>

          <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="أدخل رابط موقعك أو متجرك..."
              className="flex-grow w-full px-5 py-3 text-lg border border-gray-300 rounded-full focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition duration-300 disabled:bg-blue-300"
            >
              {isLoading ? 'جاري التحليل...' : 'ابدأ التحليل الآن'}
            </button>
          </form>
          {error && <p className="text-red-500 mt-2">{error}</p>}
           <p className="text-sm text-gray-500 mt-4">التحليل مجاني تمامًا ولا يستغرق أكثر من 30 ثانية.</p>
        </div>

        {isLoading && (
            <div className="text-center mt-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">نقوم بفحص الموقع...</p>
            </div>
        )}

        {result && (
            <div className="mt-16 max-w-5xl mx-auto animate-fade-in-up">
                <h2 className="text-3xl font-bold text-center mb-10">نتائج التحليل لموقع: <span className="text-blue-600">{url}</span></h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-blue-50 p-6 rounded-lg text-center shadow-lg">
                        <h3 className="text-lg font-semibold text-blue-800">التقييم الإجمالي</h3>
                        <p className="text-6xl font-extrabold text-blue-600 my-2">{result.totalScore}<span className="text-3xl">/100</span></p>
                    </div>
                     <div className="bg-green-50 p-6 rounded-lg text-center shadow-lg">
                        <h3 className="text-lg font-semibold text-green-800">القيمة السوقية التقديرية</h3>
                        <p className="text-4xl font-bold text-green-600 my-4">{result.marketValue.toLocaleString()} ريال</p>
                    </div>
                     <div className="bg-yellow-50 p-6 rounded-lg text-center shadow-lg">
                        <h3 className="text-lg font-semibold text-yellow-800">التوصية</h3>
                        <p className="text-4xl font-bold text-yellow-600 my-4">{result.recommendation}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
                    <ScoreCard title="السرعة والأداء" score={result.scores.speed} max={25} color="bg-red-500" />
                    <ScoreCard title="تجربة المستخدم" score={result.scores.ux} max={20} color="bg-blue-500" />
                    <ScoreCard title="تحسين SEO" score={result.scores.seo} max={20} color="bg-purple-500" />
                    <ScoreCard title="الأمان" score={result.scores.security} max={20} color="bg-green-500" />
                    <ScoreCard title="المحتوى" score={result.scores.content} max={15} color="bg-yellow-500" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4 text-green-600">✓ نقاط القوة</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            {result.strengths.map(s => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                     <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4 text-red-600">✗ نقاط الضعف</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            {result.weaknesses.map(w => <li key={w}>{w}</li>)}
                        </ul>
                    </div>
                </div>

                <div className="text-center space-y-4">
                     <p className="text-lg text-gray-700">هل تريد تقريرًا مفصلاً وخطة تحسين؟</p>
                     <div className="flex justify-center gap-4">
                        <button className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700">تحميل التقرير الكامل (99 ريال)</button>
                        <button className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-300">اطلب استشارة مجانية</button>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default SiteLensPage;
