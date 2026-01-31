/**
 * DoctorResults.jsx
 * AI analysis results screen for doctors
 * 
 * Displays the AI-generated analysis of an X-ray including
 * the diagnosis, confidence level, heatmap, and allows the
 * doctor to add notes and mark the case as reviewed.
 */
import { useState } from 'react';
import { AIChatbot } from '../components/AIChatbot';

/**
 * DoctorResults component
 * @param {Object} props
 * @param {Object} props.caseData - The case data including AI analysis
 * @param {string} props.doctorName - Name of the reviewing doctor
 * @param {Function} props.onMarkReviewed - Callback when case is marked reviewed
 * @param {Function} props.onBack - Callback to go back to dashboard
 */
export function DoctorResults({ caseData, doctorName, onMarkReviewed, onBack }) {
    const [notes, setNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Get color classes based on risk level
     */
    const getRiskColor = (riskLevel) => {
        switch (riskLevel) {
            case 'high': return 'text-red-600 bg-red-100';
            case 'medium': return 'text-yellow-600 bg-yellow-100';
            case 'low': return 'text-green-600 bg-green-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    /**
     * Handle form submission
     * TODO: Replace with actual API call to markCaseReviewed()
     */
    const handleSubmit = async () => {
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        onMarkReviewed(caseData.id, notes);
    };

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
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Patient Info */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {caseData.patientName}
                            </h1>
                            <p className="text-gray-600">
                                Submitted on {caseData.submissionDate}
                            </p>
                        </div>
                        <span className={`px-4 py-2 rounded-full font-medium ${getRiskColor(caseData.riskLevel)}`}>
                            {caseData.riskLevel.charAt(0).toUpperCase() + caseData.riskLevel.slice(1)} Risk
                        </span>
                    </div>
                </div>

                {/* Patient-Reported Symptoms Section */}
                {/* Patient-provided clinical context */}
                {/* TODO: Fetch this data from backend in production */}
                {caseData.patientSymptoms && (
                    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                        <h2 className="font-semibold text-gray-900 mb-4">Patient-Reported Symptoms</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                            {caseData.patientSymptoms.fever && (
                                <div>
                                    <span className="text-gray-500">Fever:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.fever}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.temperature && (
                                <div>
                                    <span className="text-gray-500">Temperature:</span>
                                    <span className="ml-2 font-medium text-gray-900">{caseData.patientSymptoms.temperature} °C</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.cough && (
                                <div>
                                    <span className="text-gray-500">Cough:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.cough}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.shortnessOfBreath && (
                                <div>
                                    <span className="text-gray-500">Shortness of Breath:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.shortnessOfBreath}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.chestPain && (
                                <div>
                                    <span className="text-gray-500">Chest Pain:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.chestPain}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.age && (
                                <div>
                                    <span className="text-gray-500">Age:</span>
                                    <span className="ml-2 font-medium text-gray-900">{caseData.patientSymptoms.age}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.smokingStatus && (
                                <div>
                                    <span className="text-gray-500">Smoking:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.smokingStatus}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.bloodTestDone && (
                                <div>
                                    <span className="text-gray-500">Blood Test Available:</span>
                                    <span className="ml-2 font-medium text-gray-900 capitalize">{caseData.patientSymptoms.bloodTestDone}</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.bloodTestDone === 'yes' && caseData.patientSymptoms.wbcCount && (
                                <div>
                                    <span className="text-gray-500">WBC Count:</span>
                                    <span className="ml-2 font-medium text-gray-900">{caseData.patientSymptoms.wbcCount} cells/µL</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.bloodTestDone === 'yes' && caseData.patientSymptoms.crp && (
                                <div>
                                    <span className="text-gray-500">CRP:</span>
                                    <span className="ml-2 font-medium text-gray-900">{caseData.patientSymptoms.crp} mg/L</span>
                                </div>
                            )}
                            {caseData.patientSymptoms.bloodTestDone === 'yes' && caseData.patientSymptoms.plateletCount && (
                                <div>
                                    <span className="text-gray-500">Platelet Count:</span>
                                    <span className="ml-2 font-medium text-gray-900">{caseData.patientSymptoms.plateletCount} cells/µL</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* X-Ray Images */}
                    <div className="space-y-6">
                        {/* Original X-Ray */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h2 className="font-semibold text-gray-900">Original X-Ray</h2>
                            </div>
                            <div className="p-4 bg-gray-900">
                                <img
                                    src={caseData.xrayImageUrl}
                                    alt="Patient X-Ray"
                                    className="w-full h-80 object-contain rounded-lg"
                                />
                            </div>
                        </div>

                        {/* AI Heatmap */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h2 className="font-semibold text-gray-900">AI Analysis Heatmap</h2>
                            </div>
                            <div className="p-4 bg-gray-900">
                                <img
                                    src={caseData.heatmapImageUrl}
                                    alt="AI Heatmap Analysis"
                                    className="w-full h-80 object-contain rounded-lg"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Analysis Details */}
                    <div className="space-y-6">
                        {/* AI Diagnosis */}
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="font-semibold text-gray-900 mb-4">AI Diagnosis</h2>

                            <div className="mb-4">
                                <div className="text-xl font-bold text-gray-900">
                                    {caseData.diagnosis}
                                </div>
                                <div className="flex items-center mt-2">
                                    <span className="text-gray-600 mr-2">Confidence:</span>
                                    <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                                        <div
                                            className="bg-blue-600 h-2 rounded-full"
                                            style={{ width: `${caseData.confidence}%` }}
                                        />
                                    </div>
                                    <span className="ml-2 font-medium">{caseData.confidence}%</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-4">
                                <h3 className="font-medium text-gray-900 mb-2">AI Observations</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    {caseData.aiObservation}
                                </p>
                            </div>
                        </div>

                        {/* Doctor Notes */}
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="font-semibold text-gray-900 mb-4">Your Notes</h2>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add your clinical notes and final diagnosis..."
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                            />

                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className={`w-full mt-4 py-3 px-6 rounded-lg font-semibold transition-all ${isSubmitting
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg'
                                    }`}
                            >
                                {isSubmitting ? 'Submitting...' : 'Mark as Reviewed'}
                            </button>
                        </div>

                        {/* Reviewing Doctor */}
                        <div className="bg-gray-100 rounded-xl p-4 text-sm text-gray-600">
                            Reviewing as: <strong>{doctorName}</strong>
                        </div>
                    </div>
                </div>
            </main>

            {/* AI Chatbot - for guidance only */}
            <AIChatbot />
        </div>
    );
}
