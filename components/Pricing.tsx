
import React from 'react';
import { Icon } from './common/Icon';
import { Card } from './common/Card';

const plans = [
  {
    name: '기본 플랜',
    price: '$29',
    description: '개인 및 소규모 팀을 위한 필수 기능',
    features: ['100장 OCR 분석/월', '50개 카피 생성/월', '기본 분석 리포트', '이메일 지원'],
    cta: '플랜 시작하기',
    featured: false,
  },
  {
    name: '프로 플랜',
    price: '$79',
    description: '전문가를 위한 고급 기능 및 분석',
    features: ['500장 OCR 분석/월', '200개 카피 생성/월', '고급 AI 분석 리포트', 'A/B 테스트 버전 제공', '우선 지원'],
    cta: '프로 플랜 시작하기',
    featured: true,
  },
  {
    name: '비즈니스 플랜',
    price: '$199',
    description: '대규모 비즈니스와 에이전시를 위한 솔루션',
    features: ['2000장 OCR 분석/월', '1000개 카피 생성/월', 'API 접근', '전담 매니저 지원'],
    cta: '문의하기',
    featured: false,
  },
];

export const Pricing: React.FC = () => {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">가격 정책</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">당신의 비즈니스에 맞는 플랜을 선택하세요</p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.featured ? 'border-purple-500 border-2' : ''}`}>
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="mt-2 text-gray-400">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-base font-medium text-gray-400">/월</span>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Icon name="check" className="w-5 h-5 text-purple-400 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`mt-8 w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-300 ${plan.featured ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}>
                {plan.cta}
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
