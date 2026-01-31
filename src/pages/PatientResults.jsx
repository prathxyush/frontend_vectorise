/**
 * PatientResults.jsx
 * X-ray analysis results screen for patients
 * 
 * Shows the patient their uploaded X-ray and indicates
 * that the results are being reviewed by their doctor.
 */
import { AIChatbot } from '../components/AIChatbot';

/**
 * PatientResults component
 * @param {Object} props
 * @param {string} props.patientName - Name of the patient
 * @param {string} props.xrayImageUrl - URL of the uploaded X-ray image
 * @param {string} props.assignedDoctorName - Name of the assigned doctor
 * @param {Function} props.onBack - Callback to go back to dashboard
 */
export function PatientResults({ patientName, xrayImageUrl, assignedDoctorName, onBack }) {
    return (
        <div className="min-h-screen bg-transparent">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <button
                        onClick={onBack}
                        className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <span className="mr-2">←</span>
                        Back to Dashboard
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-3xl mx-auto px-4 py-8">
                {/* Success Message */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8 text-center">
                    <div className="text-4xl mb-4">✅</div>
                    <h1 className="text-2xl font-bold text-green-900 mb-2">
                        X-Ray Uploaded Successfully!
                    </h1>
                    <p className="text-green-700">
                        Your X-ray has been submitted for AI analysis and doctor review
                    </p>
                </div>

                {/* X-Ray Preview */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="font-semibold text-gray-900">Your Uploaded X-Ray</h2>
                    </div>
                    <div className="p-4">
                        <img
                            src={xrayImageUrl}
                            alt="Uploaded X-Ray"
                            className="w-full h-80 object-contain rounded-lg bg-gray-100"
                        />
                    </div>
                </div>

                {/* Status Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="font-semibold text-gray-900 mb-4">Review Status</h2>

                    <div className="space-y-4">
                        {/* AI Analysis Status */}
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                <span className="text-green-600">✓</span>
                            </div>
                            <div>
                                <div className="font-medium text-gray-900">AI Analysis Complete</div>
                                <div className="text-sm text-gray-500">Initial screening done</div>
                            </div>
                        </div>

                        {/* Doctor Review Status */}
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                                <span className="text-yellow-600">⏳</span>
                            </div>
                            <div>
                                <div className="font-medium text-gray-900">Pending Doctor Review</div>
                                <div className="text-sm text-gray-500">
                                    {assignedDoctorName} will review your results
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Information Card */}
                <div className="bg-blue-50 rounded-xl p-6">
                    <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
                    <ul className="text-blue-800 space-y-2">
                        <li>• Your doctor will review the AI analysis results</li>
                        <li>• They will provide their professional diagnosis</li>
                        <li>• You will be notified when the review is complete</li>
                        <li>• You can view the full results once approved</li>
                    </ul>
                </div>

                {/* Patient Info */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    Patient: {patientName}
                </div>
            </main>

            {/* AI Chatbot - for guidance only */}
            <AIChatbot />
        </div>
    );
}
