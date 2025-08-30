
import React from 'react';
import { AnalysisResult } from '../types';
import { Card } from './common/Card';
import { Icon } from './common/Icon';

interface ResultsViewProps {
  result: AnalysisResult | null;
  onReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result, onReset }) => {
  if (!result) {
    return (
      <div className="text-center my-16">
        <h2 className="text-2xl font-bold text-red-500">분석 결과를 불러오지 못했습니다.</h2>
        <button
          onClick={onReset}
          className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          다시 시작하기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto my-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <Icon name="sparkles" className="w-16 h-16 text-purple-400 mx-auto" />
        <h1 className="text-4xl font-extrabold text-white mt-4">AI 분석 및 생성 결과</h1>
        <p className="text-gray-400 mt-2">데이터 기반으로 최적화된 카피라이팅을 확인하세요.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Analysis Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white border-b-2 border-purple-500 pb-2">
            카피라이팅 심층 분석
          </h2>
          {result.analysis.map((section, index) => (
            <Card key={index} className="bg-gray-800/50">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">{section.title}</h3>
              {Array.isArray(section.content) ? (
                 <ul className="space-y-2 list-disc list-inside text-gray-300">
                    {section.content.map((point, i) => <li key={i}>{point}</li>)}
                 </ul>
              ) : (
                <p className="text-gray-300">{section.content}</p>
              )}
            </Card>
          ))}
        </div>

        {/* Generated Copy Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white border-b-2 border-green-500 pb-2">
            AI 추천 카피 (A/B 테스트용)
          </h2>
          {result.generated_copy.map((copy, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-green-300">{copy.version}</h3>
                <button 
                  onClick={() => navigator.clipboard.writeText(`${copy.headline}\n\n${copy.body}\n\n${copy.cta}`)}
                  className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-semibold py-1 px-3 rounded-md transition-colors"
                >
                  복사
                </button>
              </div>
              <div className="space-y-3">
                <p className="text-lg font-bold text-white">"{copy.headline}"</p>
                <p className="text-gray-300">{copy.body}</p>
                <p className="font-semibold text-green-400 bg-green-900/50 inline-block px-3 py-1 rounded">{copy.cta}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
        <button
          onClick={onReset}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300"
        >
          새로운 분석 시작하기
        </button>
      </div>
    </div>
  );
};
