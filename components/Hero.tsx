
import React from 'react';
import { Icon } from './common/Icon';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="text-center py-20 md:py-32">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">
        AI 카피라이팅 분석으로 매출을 극대화하세요
      </h1>
      <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
        성공한 상세페이지의 비밀을 파헤치세요. Solar Pro 2 OCR과 Gemini AI가 만나 수작업 대비 99%의 시간을 절약하고, 데이터 기반으로 최적화된 카피를 자동 생성합니다.
      </p>
      <button 
        onClick={onGetStarted}
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-purple-500/30"
      >
        <span>지금 바로 시작하기</span>
        <Icon name="arrow-right" className="inline-block w-5 h-5 ml-2" />
      </button>
    </div>
  );
};
