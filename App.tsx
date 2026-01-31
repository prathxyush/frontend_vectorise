import { useState } from 'react';
import { RoleSelection } from './components/RoleSelection';
import { AuthenticationChoice } from './components/AuthenticationChoice';
import { DoctorRegistration } from './components/DoctorRegistration';
import { PatientRegistration } from './components/PatientRegistration';
import { LoginScreen } from './components/LoginScreen';
import { DoctorDashboard } from './components/DoctorDashboard';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorResults } from './components/DoctorResults';
import { PatientResults } from './components/PatientResults';
import { AIReviewInProgress } from './components/AIReviewInProgress';

type Screen = 'role-selection' | 'auth-choice' | 'register' | 'login' | 'doctor-dashboard' | 'patient-dashboard' | 'doctor-results' | 'patient-results' | 'ai-review-in-progress';
type Role = 'doctor' | 'patient' | null;

// Mock doctor data for patient registration
const mockDoctors = [
  { id: '1', name: 'Dr. Sarah Johnson', hospital: 'City General Hospital', specialization: 'Radiology' },
  { id: '2', name: 'Dr. Michael Chen', hospital: 'University Medical Center', specialization: 'Pulmonology' },
  { id: '3', name: 'Dr. Emily Rodriguez', hospital: 'St. Mary\'s Hospital', specialization: 'Internal Medicine' },
  { id: '4', name: 'Dr. James Williams', hospital: 'Regional Health Center', specialization: 'Radiology' },
];

// Mock case data for doctor review
const mockCaseData = {
  id: '1',
  patientName: 'John Anderson',
  submissionDate: '2026-01-30',
  xrayImageUrl: 'https://images.unsplash.com/photo-1631651363531-fd29aec4cb5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVzdCUyMHgtcmF5JTIwbWVkaWNhbHxlbnwxfHx8fDE3Njk4MTE0MjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  heatmapImageUrl: 'https://images.unsplash.com/photo-1767556030469-9c135b2e9a9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGhlcm1hbCUyMGhlYXRtYXB8ZW58MXx8fHwxNzY5ODUwNjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  diagnosis: 'Pneumonia Suspected',
  confidence: 87,
  riskLevel: 'medium' as const,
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

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('role-selection');
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [currentUser, setCurrentUser] = useState<{ name: string; assignedDoctor?: typeof mockDoctors[0] } | null>(null);
  const [uploadedXRayUrl, setUploadedXRayUrl] = useState<string | null>(null);
  // Patient-provided clinical context
  // TODO: Fetch this data from backend in production
  const [patientSymptoms, setPatientSymptoms] = useState<object | null>(null);

  const handleRoleSelection = (role: 'doctor' | 'patient') => {
    setSelectedRole(role);
    setCurrentScreen('auth-choice');
  };

  const handleRegister = () => {
    setCurrentScreen('register');
  };

  const handleLogin = () => {
    setCurrentScreen('login');
  };

  const handleRegistrationSuccess = () => {
    setCurrentScreen('login');
  };

  const handleLoginSuccess = (role: 'doctor' | 'patient') => {
    // Mock user data after login
    if (role === 'doctor') {
      setCurrentUser({ name: 'Dr. Sarah Johnson' });
      setCurrentScreen('doctor-dashboard');
    } else {
      setCurrentUser({
        name: 'John Anderson',
        assignedDoctor: mockDoctors[0] // Mock assigned doctor
      });
      setCurrentScreen('patient-dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedRole(null);
    setUploadedXRayUrl(null);
    setPatientSymptoms(null);
    setCurrentScreen('role-selection');
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setCurrentScreen('role-selection');
  };

  const handleBackToAuthChoice = () => {
    setCurrentScreen('auth-choice');
  };

  const handleBackToDoctorDashboard = () => {
    setCurrentScreen('doctor-dashboard');
  };

  const handleBackToPatientDashboard = () => {
    setCurrentScreen('patient-dashboard');
  };

  const handleReviewCase = (caseId: string) => {
    console.log('Reviewing case:', caseId);
    if (caseId === 'new-upload') {
      setCurrentScreen('ai-review-in-progress');
    } else {
      setCurrentScreen('doctor-results');
    }
  };

  const handleAnalysisComplete = () => {
    setCurrentScreen('doctor-results');
  };

  const handleUploadXRay = (file: File, symptoms?: object) => {
    console.log('Uploading X-ray:', file.name);

    // Create a local URL for the uploaded file
    const fileUrl = URL.createObjectURL(file);
    setUploadedXRayUrl(fileUrl);

    // Store patient-provided symptoms
    // TODO: Send these fields to backend later
    if (symptoms) {
      setPatientSymptoms(symptoms);
    }

    // Navigate to patient results screen
    setCurrentScreen('patient-results');
  };

  const handleMarkReviewed = (caseId: string, notes: string) => {
    console.log('Case marked as reviewed:', caseId, 'Notes:', notes);
    // Navigate back to doctor dashboard
    setCurrentScreen('doctor-dashboard');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('patient-dashboard');
  };

  return (
    <>
      {currentScreen === 'role-selection' && (
        <RoleSelection onContinue={handleRoleSelection} />
      )}

      {currentScreen === 'auth-choice' && selectedRole && (
        <AuthenticationChoice
          role={selectedRole}
          onRegister={handleRegister}
          onLogin={handleLogin}
          onBack={handleBackToRoleSelection}
        />
      )}

      {currentScreen === 'register' && selectedRole === 'doctor' && (
        <DoctorRegistration
          onSuccess={handleRegistrationSuccess}
          onBack={handleBackToAuthChoice}
        />
      )}

      {currentScreen === 'register' && selectedRole === 'patient' && (
        <PatientRegistration
          doctors={mockDoctors}
          onSuccess={handleRegistrationSuccess}
          onBack={handleBackToAuthChoice}
        />
      )}

      {currentScreen === 'login' && selectedRole && (
        <LoginScreen
          role={selectedRole}
          onLoginSuccess={handleLoginSuccess}
          onBack={handleBackToAuthChoice}
        />
      )}

      {currentScreen === 'doctor-dashboard' && currentUser && (
        <DoctorDashboard
          doctorName={currentUser.name}
          onReviewCase={handleReviewCase}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === 'patient-dashboard' && currentUser && currentUser.assignedDoctor && (
        <PatientDashboard
          patientName={currentUser.name}
          assignedDoctor={currentUser.assignedDoctor}
          onUploadXRay={handleUploadXRay}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === 'doctor-results' && currentUser && (
        <DoctorResults
          caseData={mockCaseData}
          doctorName={currentUser.name}
          onMarkReviewed={handleMarkReviewed}
          onBack={handleBackToDoctorDashboard}
        />
      )}

      {currentScreen === 'ai-review-in-progress' && (
        <AIReviewInProgress
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}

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