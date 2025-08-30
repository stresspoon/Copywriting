
import React from 'react';
import { Icon, IconName } from './common/Icon';
import { Card } from './common/Card';

interface FeatureItemProps {
  icon: IconName;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description }) => (
  <Card className="text-center transform hover:-translate-y-2 transition-transform duration-300 h-full">
    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-500 text-white mb-4">
      <Icon name={icon} className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </Card>
);

export const Features: React.FC = () => {
  const features = [
    {
      icon: 'rocket' as IconName,
      title: '압도적인 시간 절약',
      description: '수동 분석 대비 99%의 시간을 절약하여 비즈니스 핵심에 집중할 수 있습니다.',
    },
    {
      icon: 'check' as IconName,
      title: '높은 OCR 정확도',
      description: '95% 이상의 한국어 인식률로 복잡한 상세페이지도 완벽하게 텍스트로 변환합니다.',
    },
    {
      icon: 'chart' as IconName,
      title: '데이터 기반 분석',
      description: 'Gemini AI가 성공 패턴을 분석하여 감성과 논리를 모두 잡는 최적의 카피를 제안합니다.',
    },
    {
      icon: 'edit' as IconName,
      title: '자동 카피 생성',
      description: '클릭 한 번으로 A/B 테스트가 가능한 여러 버전의 설득력 있는 카피를 즉시 생성합니다.',
    },
  ];

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">Everything you need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">혁신적인 기능들</p>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            단순한 도구를 넘어, 당신의 비즈니스를 위한 강력한 성장 엔진이 되어 드립니다.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureItem key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
};
