'use client';

import { useState } from 'react';
import { Moon, Sun, Lock, Mail, Sparkles, Crown, User, Shield } from 'lucide-react';

interface LoginFormProps {
  onLogin: (data: { token: string; user: any }) => void;
}

const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      onLogin(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const predefinedAccounts = [
    { email: 'admin@acme.test', label: 'Acme Admin', icon: Crown, color: 'text-yellow-500' },
    { email: 'user@acme.test', label: 'Acme User', icon: User, color: 'text-blue-500' },
    { email: 'admin@globex.test', label: 'Globex Admin', icon: Shield, color: 'text-purple-500' },
    { email: 'user@globex.test', label: 'Globex User', icon: User, color: 'text-green-500' },
  ];

  const bgGradient = isDark
    ? 'from-gray-900 via-slate-800 to-black'
    : 'from-white via-blue-50 to-indigo-100';

  const cardBg = isDark ? 'bg-gray-800/80' : 'bg-white/80';
  const cardBorder = isDark ? 'border-gray-700/50' : 'border-white/20';
  const textPrimary = isDark ? 'text-gray-100' : 'text-gray-900';
  const textSecondary = isDark ? 'text-gray-400' : 'text-gray-500';
  const inputBg = isDark ? 'bg-gray-700/50' : 'bg-white/50';
  const inputBorder = isDark ? 'border-gray-600' : 'border-gray-300';
  const inputText = isDark ? 'text-gray-100' : 'text-gray-900';
  const inputPlaceholder = isDark ? 'placeholder-gray-400' : 'placeholder-gray-500';
  const inputFocusBorder = isDark ? 'focus:border-purple-400' : 'focus:border-indigo-500';
  const inputFocusRing = isDark ? 'focus:ring-purple-400/20' : 'focus:ring-indigo-500/20';
  const iconColor = isDark ? 'text-gray-400' : 'text-gray-500';
  const headerIconBg = isDark ? 'bg-purple-600/20' : 'bg-indigo-100';
  const headerIconColor = isDark ? 'text-purple-400' : 'text-indigo-600';
  const buttonGradient = isDark
    ? 'from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
    : 'from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700';
  const buttonShadow = isDark ? 'shadow-purple-500/25' : 'shadow-indigo-500/25';
  const dividerBorder = isDark ? 'border-gray-700' : 'border-gray-200';
  const accountButtonBg = isDark ? 'hover:bg-gray-700/30' : 'hover:bg-indigo-50/50';
  const accountButtonBorder = isDark ? 'border-gray-700/50' : 'border-gray-200/50';
  const accountButtonText = isDark ? 'text-gray-200' : 'text-gray-700';
  const accountButtonHoverText = isDark ? 'hover:text-white' : 'hover:text-indigo-700';
  const accountIconBg = isDark ? 'bg-gray-700/50' : 'bg-gray-100/50';
  const accountTagBg = isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-600';
  const infoBg = isDark ? 'bg-gray-700/20' : 'bg-indigo-50/50';
  const infoBorder = isDark ? 'border-gray-700/30' : 'border-indigo-200/50';
  const errorBg = isDark ? 'bg-red-900/20' : 'bg-red-50/80';
  const errorBorder = isDark ? 'border-red-700/30' : 'border-red-200/50';
  const errorText = isDark ? 'text-red-200' : 'text-red-800';
  const toggleBg = isDark ? 'bg-yellow-500/30 hover:bg-yellow-500/40' : 'bg-gray-800/20 hover:bg-gray-800/30';
  const toggleText = isDark ? 'text-yellow-300' : 'text-gray-800';
  const blob1 = isDark ? 'bg-purple-500' : 'bg-indigo-400';
  const blob2 = isDark ? 'bg-indigo-500' : 'bg-purple-400';

  return (
    <div className={`min-h-screen flex items-center justify-center transition-all duration-500 p-4 bg-gradient-to-br ${bgGradient}`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 animate-pulse ${blob1}`}></div>
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 animate-pulse ${blob2}`} style={{animationDelay: '2s'}}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin bg-gradient-to-r ${isDark ? 'from-purple-500 to-indigo-500' : 'from-indigo-400 to-purple-400'}`} style={{animationDuration: '20s'}}></div>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className={`fixed top-6 right-6 z-50 p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-2xl backdrop-blur-xl border border-white/20 ${toggleBg} ${toggleText}`}
      >
        {isDark ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
      </button>

      <div className="w-full max-w-md relative z-10">
        {/* Main Login Card */}
        <div className={`shadow-2xl rounded-2xl p-8 border transform transition-all duration-500 hover:shadow-3xl backdrop-blur-xl ${cardBg} ${cardBorder}`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-2xl mb-4 shadow-lg ${headerIconBg}`}>
              <Sparkles className={`h-8 w-8 ${headerIconColor}`} />
            </div>
            <h1 className={`text-3xl font-bold mb-2 ${textPrimary}`}>Welcome Back</h1>
            <p className={`text-lg ${textSecondary}`}>Sign in to access your notes</p>
          </div>

          {/* Login Form */}
          <div className="space-y-6">
            <div>
              <label className={`block text-sm font-semibold mb-3 ${textPrimary}`}>Email Address</label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${iconColor}`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 ${inputBg} ${inputBorder} ${inputText} ${inputPlaceholder} ${inputFocusBorder} ${inputFocusRing}`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-3 ${textPrimary}`}>Password</label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${iconColor}`} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 ${inputBg} ${inputBorder} ${inputText} ${inputPlaceholder} ${inputFocusBorder} ${inputFocusRing}`}
                  required
                />
              </div>
            </div>

            {error && (
              <div className={`rounded-xl p-4 border backdrop-blur-xl ${errorBg} ${errorBorder} ${errorText}`}>
                <p className="font-medium text-sm">{error}</p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-2xl shadow-lg bg-gradient-to-r ${buttonGradient} ${buttonShadow}`}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Signing in...</span>
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </div>

          {/* Test Accounts Section */}
          <div className={`mt-10 pt-8 border-t ${dividerBorder}`}>
            <h3 className={`text-lg font-bold mb-6 text-center flex items-center justify-center gap-2 ${textPrimary}`}>
              <div className={`p-2 rounded-lg ${headerIconBg}`}>
                <User className={`h-5 w-5 ${headerIconColor}`} />
              </div>
              Demo Accounts
            </h3>
            
            <div className="grid grid-cols-1 gap-3">
              {predefinedAccounts.map((account) => {
                const IconComponent = account.icon;
                return (
                  <button
                    key={account.email}
                    onClick={() => {
                      setEmail(account.email);
                      setPassword('password');
                    }}
                    className={`group flex items-center space-x-4 w-full text-left p-4 rounded-xl border transition-all duration-300 hover:scale-105 transform hover:shadow-lg ${accountButtonBg} ${accountButtonBorder} ${accountButtonText} ${accountButtonHoverText}`}
                  >
                    <div className={`p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 ${accountIconBg}`}>
                      <IconComponent className={`h-5 w-5 ${account.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{account.label}</div>
                      <div className={`text-xs ${textSecondary}`}>{account.email}</div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${accountTagBg}`}>
                      Click to fill
                    </div>
                  </button>
                );
              })}
            </div>

            <div className={`mt-6 p-4 rounded-xl border ${infoBg} ${infoBorder} ${textSecondary}`}>
              <p className="text-sm text-center flex items-center justify-center gap-2">
                <Lock className="h-4 w-4" />
                All demo accounts use password: <span className="font-mono font-semibold">"password"</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className={`text-sm ${textSecondary}`}>Secure login powered by modern encryption</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;