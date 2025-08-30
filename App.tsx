import React, { useState, useCallback } from 'react';
import { AppState, AnalysisResult, UploadedFile } from './types';
import { analyzeCopywriting } from './services/geminiService';
import { extractTextFromImage } from './services/ocrService';

import { Header } from './Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { UploadZone } from './UploadZone';
import { ProcessingView } from './ProcessingView';
import { ResultsView } from './components/ResultsView';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleReset = useCallback(() => {
    setAppState(AppState.LANDING);
    setAnalysisResult(null);
    setUploadedFiles([]);
    setError(null);
    setIsProcessing(false);
  }, []);

  const handleGetStarted = () => {
      const uploadSection = document.getElementById('upload-section');
      if (uploadSection) {
          uploadSection.scrollIntoView({ behavior: 'smooth' });
      }
  };

  const handleFilesUploaded = useCallback(async (files: File[]) => {
    if (isProcessing) return;

    if (files.length === 0) {
        return;
    }
    
    setUploadedFiles(files.map(file => ({ name: file.name, size: file.size })));
    setAppState(AppState.PROCESSING);
    setError(null);
    setIsProcessing(true);
    
    try {
        // For this implementation, we process only the first uploaded file.
        const firstFile = files[0];
        
        // Step 1: Perform OCR to extract text from the image.
        const ocrText = await extractTextFromImage(firstFile);

        if (!ocrText || ocrText.trim() === '') {
            throw new Error("OCR failed to extract any text from the image. The image might be empty or unsupported.");
        }

        // Step 2: Analyze the extracted text with Gemini AI.
        const result = await analyzeCopywriting(ocrText);
        setAnalysisResult(result);
        setAppState(AppState.RESULTS);
    } catch (e) {
        const err = e as Error;
        setError(err.message || 'An unknown error occurred.');
        // Go back to landing to show the error and allow retry
        setAppState(AppState.LANDING); 
    } finally {
        setIsProcessing(false);
    }
  }, [isProcessing]);
  
  const renderContent = () => {
    switch (appState) {
      case AppState.PROCESSING:
        return <ProcessingView files={uploadedFiles} />;
      case AppState.RESULTS:
        return <ResultsView result={analysisResult} onReset={handleReset} />;
      case AppState.LANDING:
      default:
        return (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <Features />
            <div id="upload-section" className="pt-10">
              <UploadZone onFilesUploaded={handleFilesUploaded} />
            </div>
            <Pricing />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header onReset={handleReset}/>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        {error && (
            <div className="my-4 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center" role="alert">
                <p className="font-bold">An Error Occurred:</p>
                <p>{error}</p>
            </div>
        )}
        {renderContent()}
      </main>
      <footer className="border-t border-gray-800 mt-16">
          <div className="container mx-auto px-6 py-8 text-center text-gray-500">
              <p>&copy; {new Date().getFullYear()} AI Copy Analyzer. All rights reserved.</p>
              <p className="text-sm mt-2">Powered by Solar Pro 2 & Google Gemini</p>
          </div>
      </footer>
    </div>
  );
};

export default App;