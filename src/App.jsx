/**
 * App.jsx
 * Main application component - handles screen navigation and global state
 * 
 * This is a single-page application that manages navigation between screens
 * using React state instead of a router, keeping the UI flow simple.
 */
import { useState } from 'react';

// Page components
import { RoleSelection } from './pages/RoleSelection';
import { AuthenticationChoice } from './pages/AuthenticationChoice';
import { DoctorRegistration } from './pages/DoctorRegistration';
import { PatientRegistration } from './pages/PatientRegistration';
import { LoginScreen } from './pages/LoginScreen';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorResults } from './pages/DoctorResults';
import { PatientResults } from './pages/PatientResults';
import { AIReviewInProgress } from './pages/AIReviewInProgress';
import DotGrid from './components/DotGrid';

// Mock data for doctors list (used in patient registration)
// TODO: Replace with API call to fetchDoctorsList()
const mockDoctors = [
    { id: '1', name: 'Dr. Sarah Johnson', hospital: 'City General Hospital', specialization: 'Radiology' },
    { id: '2', name: 'Dr. Michael Chen', hospital: 'University Medical Center', specialization: 'Pulmonology' },
    { id: '3', name: 'Dr. Emily Rodriguez', hospital: "St. Mary's Hospital", specialization: 'Internal Medicine' },
    { id: '4', name: 'Dr. James Williams', hospital: 'Regional Health Center', specialization: 'Radiology' },
];

// Mock case data for doctor review screen
// TODO: Replace with API call to fetchCaseDetails()
const mockCaseData = {
    id: '1',
    patientName: 'John Anderson',
    submissionDate: '2026-01-30',
    xrayImageUrl: '/src/assets/xray.png',
    heatmapImageUrl: '/src/assets/heatmap.png',
    diagnosis: 'Pneumonia Suspected',
    confidence: 87,
    riskLevel: 'medium',
    aiObservation: 'The AI analysis identifies areas of increased opacity in the right lower lobe, consistent with possible pneumonia. Patchy infiltrates are visible with irregular margins. The cardiac silhouette appears within normal limits. No pleural effusion is detected. Recommend clinical correlation with patient symptoms and consider follow-up imaging if clinically indicated.',
    // Patient-provided clinical context
    // TODO: Fetch this data from backend in production
    patientSymptoms: {
        fever: 'yes',
        temperature: '38.5',
        cough: 'severe',
        shortnessOfBreath: 'yes',
        chestPain: 'no',
        age: '45',
        smokingStatus: 'no',
        bloodTestDone: 'yes',
        wbcCount: '15000',
        crp: '50',
        plateletCount: '200000'
    }
};

/**
 * Main App component
 * Manages:
 * - Current screen state (which page is shown)
 * - Selected role (doctor or patient)
 * - Current logged-in user data
 * - Uploaded X-ray URL for patient flow
 */
export default function App() {
    // Current screen being displayed
    const [currentScreen, setCurrentScreen] = useState('role-selection');

    // Selected user role (doctor or patient)
    const [selectedRole, setSelectedRole] = useState(null);

    // Current logged-in user info
    const [currentUser, setCurrentUser] = useState(null);

    // URL of uploaded X-ray image (for patient flow)
    const [uploadedXRayUrl, setUploadedXRayUrl] = useState(null);

    // ============================================
    // GOOGLE AUTH ROLE RESOLUTION
    // ============================================
    // This flag tracks when a Google Sign-In user needs to select their role.
    // Google OAuth doesn't provide role info, so we must collect it separately.
    // When true, the RoleSelection screen will complete Google login instead of
    // navigating to auth-choice.
    const [pendingGoogleAuth, setPendingGoogleAuth] = useState(false);

    // ============================================
    // Navigation Handlers
    // ============================================

    /**
     * Handle role selection (Doctor or Patient)
     * Navigates to authentication choice screen
     * 
     * GOOGLE AUTH ROLE RESOLUTION:
     * If pendingGoogleAuth is true, this means a Google user reached role selection
     * because they didn't have a role. In that case, we complete their login here
     * instead of going to auth-choice.
     */
    const handleRoleSelection = (role) => {
        setSelectedRole(role);

        // GOOGLE AUTH ROLE RESOLUTION:
        // If user came from Google Sign-In without a role, complete login now
        if (pendingGoogleAuth) {
            setPendingGoogleAuth(false);
            // TODO: Persist role to backend for this Google user when backend is ready
            sessionStorage.setItem('googleUserRole', role);
            handleLoginSuccess(role);
            return;
        }

        setCurrentScreen('auth-choice');
    };

    /**
     * Navigate to registration screen
     */
    const handleRegister = () => {
        setCurrentScreen('register');
    };

    /**
     * Navigate to login screen
     */
    const handleLogin = () => {
        setCurrentScreen('login');
    };

    /**
     * Handle successful registration
     * Redirects user to login screen
     */
    const handleRegistrationSuccess = () => {
        setCurrentScreen('login');
    };

    /**
     * Handle successful login
     * Sets user data and navigates to appropriate dashboard
     * TODO: Replace mock user data with actual API response
     */
    const handleLoginSuccess = (role) => {
        if (role === 'doctor') {
            setCurrentUser({ name: 'Dr. Sarah Johnson' });
            setCurrentScreen('doctor-dashboard');
        } else {
            setCurrentUser({
                name: 'John Anderson',
                assignedDoctor: mockDoctors[0],
            });
            setCurrentScreen('patient-dashboard');
        }
    };

    /**
     * GOOGLE AUTH ROLE RESOLUTION:
     * Handle Google Sign-In button click from LoginScreen.
     * 
     * Google OAuth does not provide role information (Doctor/Patient).
     * This handler resolves the role before navigating to the dashboard:
     * 
     * 1. First, check sessionStorage for a previously stored role (same session)
     * 2. If no stored role, check if selectedRole is already set (normal flow)
     * 3. If still no role, redirect to RoleSelection screen to collect it
     * 
     * This ensures Google users always have a role before reaching their dashboard,
     * without being prompted multiple times in the same session.
     */
    const handleGoogleSignIn = () => {
        // Check sessionStorage for previously stored Google user role
        // This prevents duplicate role prompts within the same browser session
        const storedRole = sessionStorage.getItem('googleUserRole');

        if (storedRole) {
            // Role already known from earlier in this session - proceed directly
            handleLoginSuccess(storedRole);
            return;
        }

        if (selectedRole) {
            // Role was selected before reaching login screen - proceed with it
            // TODO: Persist role to backend for this Google user when backend is ready
            sessionStorage.setItem('googleUserRole', selectedRole);
            handleLoginSuccess(selectedRole);
            return;
        }

        // No role known - redirect to role selection
        // After user selects role, handleRoleSelection will complete the login
        setPendingGoogleAuth(true);
        setCurrentScreen('role-selection');
    };

    /**
     * Handle logout
     * Clears all user state and returns to role selection
     */
    const handleLogout = () => {
        setCurrentUser(null);
        setSelectedRole(null);
        setUploadedXRayUrl(null);
        // GOOGLE AUTH ROLE RESOLUTION: Clear stored role on logout
        sessionStorage.removeItem('googleUserRole');
        setCurrentScreen('role-selection');
    };

    /**
     * Navigate back to role selection screen
     */
    const handleBackToRoleSelection = () => {
        setSelectedRole(null);
        setCurrentScreen('role-selection');
    };

    /**
     * Navigate back to authentication choice screen
     */
    const handleBackToAuthChoice = () => {
        setCurrentScreen('auth-choice');
    };

    /**
     * Navigate back to doctor dashboard
     */
    const handleBackToDoctorDashboard = () => {
        setCurrentScreen('doctor-dashboard');
    };

    /**
     * Navigate back to patient dashboard
     */
    const handleBackToPatientDashboard = () => {
        setCurrentScreen('patient-dashboard');
    };

    /**
     * Handle case review action from doctor dashboard
     * If it's a new upload, show AI review loading screen first
     */
    const handleReviewCase = (caseId) => {
        console.log('Reviewing case:', caseId);
        if (caseId === 'new-upload') {
            setCurrentScreen('ai-review-in-progress');
        } else {
            setCurrentScreen('doctor-results');
        }
    };

    /**
     * Handle AI analysis completion
     * Navigates to doctor results screen
     */
    const handleAnalysisComplete = () => {
        setCurrentScreen('doctor-results');
    };

    /**
     * Handle X-ray file upload from patient
     * Creates a local URL for preview and navigates to results
     * TODO: Replace with actual API upload call
     */
    const handleUploadXRay = (file) => {
        console.log('Uploading X-ray:', file.name);

        // Create a local URL for the uploaded file
        const fileUrl = URL.createObjectURL(file);
        setUploadedXRayUrl(fileUrl);

        // Navigate to patient results screen
        setCurrentScreen('patient-results');
    };

    /**
     * Handle doctor marking a case as reviewed
     * TODO: Replace with API call to update case status
     */
    const handleMarkReviewed = (caseId, notes) => {
        console.log('Case marked as reviewed:', caseId, 'Notes:', notes);
        setCurrentScreen('doctor-dashboard');
    };

    /**
     * Navigate back to patient dashboard
     */
    const handleBackToDashboard = () => {
        setCurrentScreen('patient-dashboard');
    };

    // ============================================
    // Screen Rendering
    // ============================================

    return (
        <>
            {/* Background-only visual enhancement */}
            {/* Does not affect UI, layout, or functionality */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                pointerEvents: 'none'
            }}>
                <DotGrid
                    dotSize={5}
                    gap={15}
                    baseColor="#f0efef"
                    activeColor="#8f7eec"
                    proximity={120}
                    shockRadius={250}
                    shockStrength={5}
                    resistance={750}
                    returnDuration={1.5}
                />
            </div>
            {/* Role Selection - Initial screen */}
            {currentScreen === 'role-selection' && (
                <RoleSelection onContinue={handleRoleSelection} />
            )}

            {/* Authentication Choice - Login or Register */}
            {currentScreen === 'auth-choice' && selectedRole && (
                <AuthenticationChoice
                    role={selectedRole}
                    onRegister={handleRegister}
                    onLogin={handleLogin}
                    onBack={handleBackToRoleSelection}
                />
            )}

            {/* Doctor Registration Form */}
            {currentScreen === 'register' && selectedRole === 'doctor' && (
                <DoctorRegistration
                    onSuccess={handleRegistrationSuccess}
                    onBack={handleBackToAuthChoice}
                />
            )}

            {/* Patient Registration Form */}
            {currentScreen === 'register' && selectedRole === 'patient' && (
                <PatientRegistration
                    doctors={mockDoctors}
                    onSuccess={handleRegistrationSuccess}
                    onBack={handleBackToAuthChoice}
                />
            )}

            {/* Login Screen */}
            {currentScreen === 'login' && selectedRole && (
                <LoginScreen
                    role={selectedRole}
                    onLoginSuccess={handleLoginSuccess}
                    onGoogleSignIn={handleGoogleSignIn}
                    onBack={handleBackToAuthChoice}
                />
            )}

            {/* Doctor Dashboard */}
            {currentScreen === 'doctor-dashboard' && currentUser && (
                <DoctorDashboard
                    doctorName={currentUser.name}
                    onReviewCase={handleReviewCase}
                    onLogout={handleLogout}
                />
            )}

            {/* Patient Dashboard */}
            {currentScreen === 'patient-dashboard' && currentUser && currentUser.assignedDoctor && (
                <PatientDashboard
                    patientName={currentUser.name}
                    assignedDoctor={currentUser.assignedDoctor}
                    onUploadXRay={handleUploadXRay}
                    onLogout={handleLogout}
                />
            )}

            {/* Doctor Results - AI Analysis Review */}
            {currentScreen === 'doctor-results' && currentUser && (
                <DoctorResults
                    caseData={mockCaseData}
                    doctorName={currentUser.name}
                    onMarkReviewed={handleMarkReviewed}
                    onBack={handleBackToDoctorDashboard}
                />
            )}

            {/* AI Review Loading Screen */}
            {currentScreen === 'ai-review-in-progress' && (
                <AIReviewInProgress onAnalysisComplete={handleAnalysisComplete} />
            )}

            {/* Patient Results - X-ray Analysis View */}
            {currentScreen === 'patient-results' && currentUser && currentUser.assignedDoctor && uploadedXRayUrl && (
                <PatientResults
                    patientName={currentUser.name}
                    xrayImageUrl={uploadedXRayUrl}
                    assignedDoctorName={currentUser.assignedDoctor.name}
                    onBack={handleBackToDashboard}
                />
            )}
        </>
    );
}
