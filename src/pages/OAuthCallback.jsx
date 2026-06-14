import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiLoader } from 'react-icons/fi';

/**
 * OAuthCallback — handles the redirect from backend after Google/GitHub OAuth.
 * Backend redirects to: /#/auth/callback?token=...&name=...&email=...&role=...&team=...
 */
const OAuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginWithOAuthToken } = useApp();
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const name  = params.get('name');
    const email = params.get('email');
    const role  = params.get('role');
    const team  = params.get('team');

    setTimeout(() => {
      if (!token || !email) {
        setStatus('error');
        setErrorMsg('OAuth callback is missing required parameters.');
        return;
      }

      try {
        loginWithOAuthToken({ token, name, email, role, team });
        setStatus('success');
        setTimeout(() => navigate('/dashboard', { replace: true }), 1200);
      } catch (err) {
        setStatus('error');
        setErrorMsg(err.message || 'Authentication failed.');
      }
    }, 0);
  }, [location.search, loginWithOAuthToken, navigate]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 shadow-xl text-center space-y-4 max-w-sm w-full mx-4"
      >
        {status === 'loading' && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center mx-auto">
              <FiLoader className="w-7 h-7 text-brand-blue animate-spin" />
            </div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-white">Completing Sign In...</h2>
            <p className="text-xs text-slate-400">Verifying your credentials, please wait.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto">
              <FiCheckCircle className="w-7 h-7 text-emerald-500" />
            </div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-white">Signed In Successfully!</h2>
            <p className="text-xs text-slate-400">Redirecting to your dashboard...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto">
              <FiAlertCircle className="w-7 h-7 text-red-500" />
            </div>
            <h2 className="text-sm font-bold text-red-600 dark:text-red-400">Authentication Failed</h2>
            <p className="text-xs text-slate-400">{errorMsg}</p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="mt-2 px-5 py-2 bg-brand-blue text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Back to Login
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default OAuthCallback;
