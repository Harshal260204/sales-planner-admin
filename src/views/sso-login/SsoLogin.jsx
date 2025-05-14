import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // import useNavigate
import { ssoVerificationAPI } from '../authentication/AuthAPI';

const SsoLogin = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);
    const navigate = useNavigate(); // useNavigate hook for navigation

    useEffect(() => {
        // Extract the token and page from URL
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');
        const page = urlParams.get('page') || '/';

        if (!token) {
            setError('Missing token.');
            setLoading(false);
            return;
        }

        // Function to verify the token with the backend
        const verifyToken = async () => {
            try {
                const response = await ssoVerificationAPI({ token });

                if (response.success) {
                    // Save the user data and token in localStorage
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                    setUser(response.data.user);
                    // Redirect to the specified page using navigate
                    navigate(`/admin/${page}`);
                } else {
                    setError('Invalid token or authentication failed.');
                }
            } catch (err) {
                setError('An error occurred while verifying the token.');
            } finally {
                setLoading(false);
            }
        };

        // Verify the token
        verifyToken();
    }, [navigate]); // Dependency array contains 'navigate' instead of 'history'

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="flex flex-col items-center space-y-4">
                    <div className="animate-spin h-12 w-12 border-4 border-t-4 border-blue-600 border-solid rounded-full"></div>
                    <p className="text-xl font-medium text-gray-700">Verifying your credentials...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="bg-red-100 border border-red-500 text-red-700 p-4 rounded-lg shadow-md w-96 text-center">
                    <h3 className="font-bold text-xl mb-2">Oops!</h3>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome, {user?.name}</h2>
                <p className="text-gray-600 text-lg">You have successfully logged in.</p>
                <div className="mt-6">
                    <button
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                        onClick={() => navigate('/')}
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SsoLogin;
