import { useGoogleLogin } from '@react-oauth/google';
import { motion } from 'framer-motion';
import { LogIn } from 'lucide-react';

const GoogleSignInButton = () => {
    const login = useGoogleLogin({
        onSuccess: tokenResponse => console.log(tokenResponse),
        onError: () => console.log('Login Failed'),
    });

    return (
        <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(42, 183, 202, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => login()}
            className="flex items-center gap-3 px-6 py-2.5 bg-white text-dark font-bold rounded-full transition-all duration-300"
        >
            <div className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                    <path
                        fill="#EA4335"
                        d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z"
                    />
                    <path
                        fill="#34A853"
                        d="M16.04 18.013c-1.09.693-2.459 1.096-4.04 1.096-3.414 0-6.3-2.316-7.327-5.442l-4.042 3.13C2.58 20.98 7.005 24 12 24c3.11 0 5.924-1.033 8.134-2.806l-4.094-3.181z"
                    />
                    <path
                        fill="#4285F4"
                        d="M19.834 21.194C22.42 19.123 24 15.783 24 12c0-.825-.074-1.631-.214-2.414L12 9.582V14.4h6.818c-.286 1.536-1.127 2.809-2.382 3.613l4.094 3.181z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M4.713 13.667c-.16-.481-.253-.989-.253-1.517 0-.528.093-1.036.253-1.517l-4.026-3.115C.233 8.784 0 10.36 0 12c0 1.64.233 3.216.686 4.799l4.027-3.132z"
                    />
                </svg>
            </div>
            Sign in with Google
        </motion.button>
    );
};

export default GoogleSignInButton;
