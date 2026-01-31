/**
 * AuthenticationChoice.jsx
 * Screen where users choose between Login and Register
 * 
 * Displayed after role selection. Users can proceed to login
 * if they have an account, or register if they're new.
 */

/**
 * AuthenticationChoice component
 * @param {Object} props
 * @param {string} props.role - Selected role ('doctor' or 'patient')
 * @param {Function} props.onRegister - Callback to navigate to registration
 * @param {Function} props.onLogin - Callback to navigate to login
 * @param {Function} props.onBack - Callback to go back to role selection
 */
export function AuthenticationChoice({ role, onRegister, onLogin, onBack }) {
    const roleLabel = role === 'doctor' ? 'Doctor' : 'Patient';

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
                >
                    <span className="mr-2">←</span>
                    Back to role selection
                </button>

                {/* Header */}
                <div className="text-center mb-10">
                    <div className="text-5xl mb-4">
                        {role === 'doctor' ? '👨‍⚕️' : '🩺'}
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {roleLabel} Portal
                    </h1>
                    <p className="text-gray-600">
                        Sign in to your account or create a new one
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                    {/* Login Button */}
                    <button
                        onClick={onLogin}
                        className="w-full py-4 px-6 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                    >
                        Login
                    </button>

                    {/* Register Button */}
                    <button
                        onClick={onRegister}
                        className="w-full py-4 px-6 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors"
                    >
                        Create Account
                    </button>
                </div>

                {/* Footer Text */}
                <p className="text-center text-gray-500 mt-8 text-sm">
                    By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
}
