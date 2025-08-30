import React, { useState, useCallback } from 'react';
import { Icon } from './components/common/Icon';

interface UploadZoneProps {
  onFilesUploaded: (files: File[]) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFilesUploaded }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const uploadedFiles = Array.from(e.dataTransfer.files);
      onFilesUploaded(uploadedFiles);
    }
  }, [onFilesUploaded]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const uploadedFiles = Array.from(e.target.files);
      onFilesUploaded(uploadedFiles);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-12 p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">1. 상세페이지 이미지 업로드</h2>
        <p className="text-gray-400 mt-2">분석하고 싶은 상세페이지 이미지를 업로드하세요. (최대 20장)</p>
      </div>
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors duration-300 ${isDragging ? 'border-purple-500 bg-gray-800' : 'border-gray-600 bg-gray-800/50'}`}
      >
        <input
          type="file"
          id="file-upload"
          multiple
          accept="image/png, image/jpeg, image/webp"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-center justify-center space-y-4">
          <Icon name="upload" className="w-16 h-16 text-gray-500" />
          <p className="text-lg font-semibold text-gray-300">
            여기에 파일을 드래그 앤 드롭하거나, 클릭하여 업로드하세요.
          </p>
          <p className="text-sm text-gray-500">PNG, JPG, WEBP 파일 지원</p>
        </div>
      </div>
    </div>
  );
};