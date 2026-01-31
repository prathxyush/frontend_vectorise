/**
 * services/api.js
 * Mock API service functions
 * 
 * These are placeholder functions that return mock data immediately.
 * They simulate backend API responses for development and demo purposes.
 * 
 * TODO: Replace each function with actual backend API calls when backend is ready.
 */

/**
 * Login a user (doctor or patient)
 * TODO: Replace with actual POST /api/auth/login endpoint
 * 
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @param {string} role - Either 'doctor' or 'patient'
 * @returns {Promise<Object>} Mock user data
 */
export async function loginUser(email, password, role) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock response based on role
    if (role === 'doctor') {
        return {
            success: true,
            user: {
                id: 'doc-1',
                name: 'Dr. Sarah Johnson',
                email: email,
                role: 'doctor',
                hospital: 'City General Hospital',
                specialization: 'Radiology',
            },
        };
    } else {
        return {
            success: true,
            user: {
                id: 'pat-1',
                name: 'John Anderson',
                email: email,
                role: 'patient',
                assignedDoctorId: 'doc-1',
            },
        };
    }
}

/**
 * Register a new doctor
 * TODO: Replace with actual POST /api/auth/register/doctor endpoint
 * 
 * @param {Object} data - Doctor registration data
 * @param {string} data.name - Doctor's full name
 * @param {string} data.email - Doctor's email
 * @param {string} data.password - Doctor's password
 * @param {string} data.hospital - Hospital name
 * @param {string} data.specialization - Medical specialization
 * @returns {Promise<Object>} Registration result
 */
export async function registerDoctor(data) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
        success: true,
        message: 'Doctor registration successful. Please login.',
        userId: 'doc-new-' + Date.now(),
    };
}

/**
 * Register a new patient
 * TODO: Replace with actual POST /api/auth/register/patient endpoint
 * 
 * @param {Object} data - Patient registration data
 * @param {string} data.name - Patient's full name
 * @param {string} data.email - Patient's email
 * @param {string} data.password - Patient's password
 * @param {string} data.doctorId - Assigned doctor's ID
 * @returns {Promise<Object>} Registration result
 */
export async function registerPatient(data) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
        success: true,
        message: 'Patient registration successful. Please login.',
        userId: 'pat-new-' + Date.now(),
    };
}

/**
 * Upload an X-ray image
 * TODO: Replace with actual POST /api/xray/upload endpoint
 * 
 * @param {File} file - The X-ray image file
 * @returns {Promise<Object>} Upload result with image URL
 */
export async function uploadXRay(file) {
    // Simulate network delay for upload
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In real implementation, this would upload to a server and return the URL
    return {
        success: true,
        imageUrl: URL.createObjectURL(file),
        imageId: 'xray-' + Date.now(),
    };
}

/**
 * Start AI analysis on an X-ray image
 * TODO: Replace with actual POST /api/analysis/start endpoint
 * 
 * @param {string} imageUrl - URL of the X-ray image to analyze
 * @returns {Promise<Object>} Analysis job information
 */
export async function startAIAnalysis(imageUrl) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        success: true,
        analysisId: 'analysis-' + Date.now(),
        status: 'processing',
        estimatedTime: 30, // seconds
    };
}

/**
 * Fetch analysis results for a patient
 * TODO: Replace with actual GET /api/analysis/results/:patientId endpoint
 * 
 * @param {string} patientId - The patient's ID
 * @returns {Promise<Object>} Analysis results
 */
export async function fetchPatientResults(patientId) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    return {
        success: true,
        results: {
            diagnosis: 'Pneumonia Suspected',
            confidence: 87,
            riskLevel: 'medium',
            aiObservation: 'The AI analysis identifies areas of increased opacity in the right lower lobe, consistent with possible pneumonia.',
            heatmapUrl: 'https://images.unsplash.com/photo-1767556030469-9c135b2e9a9d?w=800',
            reviewedByDoctor: false,
            doctorNotes: null,
        },
    };
}

/**
 * Fetch list of available doctors
 * TODO: Replace with actual GET /api/doctors endpoint
 * 
 * @returns {Promise<Object>} List of doctors
 */
export async function fetchDoctorsList() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 400));

    return {
        success: true,
        doctors: [
            { id: '1', name: 'Dr. Sarah Johnson', hospital: 'City General Hospital', specialization: 'Radiology' },
            { id: '2', name: 'Dr. Michael Chen', hospital: 'University Medical Center', specialization: 'Pulmonology' },
            { id: '3', name: 'Dr. Emily Rodriguez', hospital: "St. Mary's Hospital", specialization: 'Internal Medicine' },
            { id: '4', name: 'Dr. James Williams', hospital: 'Regional Health Center', specialization: 'Radiology' },
        ],
    };
}

/**
 * Fetch cases assigned to a doctor
 * TODO: Replace with actual GET /api/doctor/cases endpoint
 * 
 * @param {string} doctorId - The doctor's ID
 * @returns {Promise<Object>} List of assigned cases
 */
export async function fetchDoctorCases(doctorId) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        success: true,
        cases: [
            {
                id: '1',
                patientName: 'John Anderson',
                submissionDate: '2026-01-30',
                status: 'pending',
                diagnosis: 'Pneumonia Suspected',
                riskLevel: 'medium',
            },
            {
                id: '2',
                patientName: 'Jane Smith',
                submissionDate: '2026-01-29',
                status: 'reviewed',
                diagnosis: 'Normal',
                riskLevel: 'low',
            },
        ],
    };
}

/**
 * Mark a case as reviewed by doctor
 * TODO: Replace with actual POST /api/doctor/cases/:caseId/review endpoint
 * 
 * @param {string} caseId - The case ID
 * @param {string} notes - Doctor's review notes
 * @returns {Promise<Object>} Review result
 */
export async function markCaseReviewed(caseId, notes) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    return {
        success: true,
        message: 'Case marked as reviewed',
        caseId: caseId,
    };
}
