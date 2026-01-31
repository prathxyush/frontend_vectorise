/**
 * AIReviewInProgress.jsx
 * Loading screen shown while AI is analyzing an X-ray
 * 
 * Displays a progress animation and automatically calls
 * the completion callback after a simulated delay.
 */
import { useEffect, useState } from 'react';

/**
 * AIReviewInProgress component
 * @param {Object} props
 * @param {Function} props.onAnalysisComplete - Callback when analysis is done
 */
export function AIReviewInProgress({ onAnalysisComplete }) {
    const [progress, setProgress] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);

    // Analysis steps to display
    const analysisSteps = [
        'Preprocessing image...',
        'Detecting lung regions...',
        'Analyzing tissue patterns...',
        'Identifying abnormalities...',
        'Generating heatmap...',
        'Compiling results...',
    ];

    /**
     * Simulate AI analysis progress
     * TODO: Replace with actual progress tracking from API
     */
    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 2;
            });
        }, 100);

        const stepInterval = setInterval(() => {
            setCurrentStep(prev => {
                if (prev >= analysisSteps.length - 1) {
                    clearInterval(stepInterval);
                    return prev;
                }
                return prev + 1;
            });
        }, 800);

        // Complete after ~5 seconds
        const completeTimeout = setTimeout(() => {
            onAnalysisComplete();
        }, 5000);

        return () => {
            clearInterval(progressInterval);
            clearInterval(stepInterval);
            clearTimeout(completeTimeout);
        };
    }, [onAnalysisComplete]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                {/* AI Icon with animation */}
                <div className="mb-8">
                    <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto flex items-center justify-center animate-pulse">
                        <span className="text-4xl">🤖</span>
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    AI Analysis in Progress
                </h1>
                <p className="text-gray-600 mb-8">
                    Our AI is examining your X-ray image
                </p>

                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                        <div
                            className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="text-sm text-gray-500">{progress}% Complete</div>
                </div>

                {/* Current Step */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        <span className="text-gray-700">{analysisSteps[currentStep]}</span>
                    </div>
                </div>

                {/* Steps List */}
                <div className="text-left space-y-2">
                    {analysisSteps.map((step, index) => (
                        <div
                            key={index}
                            className={`flex items-center text-sm ${index < currentStep
                                    ? 'text-green-600'
                                    : index === currentStep
                                        ? 'text-blue-600 font-medium'
                                        : 'text-gray-400'
                                }`}
                        >
                            <span className="mr-2">
                                {index < currentStep ? '✓' : index === currentStep ? '●' : '○'}
                            </span>
                            {step}
                        </div>
                    ))}
                </div>

                {/* Footer Text */}
                <p className="text-xs text-gray-400 mt-8">
                    This usually takes less than a minute
                </p>
            </div>
        </div>
    );
}
