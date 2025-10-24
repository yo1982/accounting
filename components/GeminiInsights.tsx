
import React, { useState } from 'react';
import getFinancialInsights from '../services/geminiService';
import { SparkleIcon } from './icons';

const GeminiInsights: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<string>('');

  const handleQuery = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse('');
    try {
      const result = await getFinancialInsights(query);
      setResponse(result);
    } catch (error) {
      setResponse('حدث خطأ. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "ما هو الشهر الأعلى إيرادات؟",
    "قارن بين أداء شهري مايو ويونيو.",
    "ما هي المنتجات التي على وشك النفاد؟",
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md h-full flex flex-col">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <SparkleIcon className="w-6 h-6 ml-2 text-blue-500" />
        رؤى مالية ذكية
      </h3>
      
      <div className="flex-1 flex flex-col">
        <div className="prose prose-sm dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg flex-1 min-h-[150px] overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : response ? (
            <p style={{ whiteSpace: 'pre-wrap' }}>{response}</p>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">اطرح سؤالاً حول بياناتك المالية للحصول على تحليل فوري. مثال: "ما هو صافي الربح لشهر يونيو؟"</p>
          )}
        </div>

        <div className="mt-4">
          <div className="flex space-x-2 rtl:space-x-reverse">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اطرح سؤالاً..."
              className="flex-1 p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-blue-500 focus:border-blue-500"
              onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
              disabled={isLoading}
            />
            <button
              onClick={handleQuery}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition"
            >
              {isLoading ? 'جاري التحليل...' : 'إرسال'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
              {quickQuestions.map(q => (
                  <button key={q} onClick={() => setQuery(q)} className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                      {q}
                  </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeminiInsights;
