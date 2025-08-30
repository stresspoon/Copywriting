
import React, { useState, useEffect } from 'react';
import { Spinner } from './components/common/Spinner';
import { UploadedFile } from './types';

interface ProcessingViewProps {
  files: UploadedFile[];
}

const steps = [
  "파일 검증 및 최적화 중...",
  "Solar Pro 2 OCR 엔진으로 텍스트 추출 중...",
  "Gemini AI가 카피 구조 및 패턴 분석 중...",
  "최적화된 카피라이팅 생성 중...",
  "분석 리포트 준비 완료!",
];

export const ProcessingView: React.FC<ProcessingViewProps> = ({ files }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2500); // Simulate step duration
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <div className="flex flex-col items-center justify-center my-16 text-center">
      <Spinner className="w-16 h-16" />
      <h2 className="text-3xl font-bold text-white mt-8">
        AI가 상세페이지를 분석하고 있습니다
      </h2>
      <p className="text-gray-400 mt-2 max-w-xl">
        잠시만 기다려주세요. 업계 최고 수준의 AI가 성공의 비밀을 찾아내고 있습니다.
        {files.length > 5 && " 파일이 많아 시간이 조금 더 소요될 수 있습니다."}
      </p>

      <div className="w-full max-w-2xl mt-12">
        <div className="relative pt-1">
          <div className="overflow-hidden h-3 mb-4 text-xs flex rounded bg-gray-700">
            <div
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-purple-500 transition-all duration-1000 ease-out"
            ></div>
          </div>
        </div>
        <p className="text-lg text-purple-300 font-semibold transition-opacity duration-500">
          {steps[currentStep]}
        </p>
      </div>
    </div>
  );
};