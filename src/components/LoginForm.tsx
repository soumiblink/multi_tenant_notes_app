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

  // Light theme styles
  if (!isDark) {
    return (
      <div className="min-h-screen flex items-center justify-center transition-all duration-500 p-4 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
        {/* Animated background elements - LIGHT */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 animate-pulse bg-indigo-400"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 animate-pulse bg-purple-400" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin bg-gradient-to-r from-indigo-400 to-purple-400" style={{animationDuration: '20s'}}></div>
        </div>

        {/* Theme Toggle - LIGHT */}
        <button
          onClick={() => setIsDark(true)}
          className="fixed top-6 right-6 z-50 p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-2xl bg-gray-800/20 hover:bg-gray-800/30 text-gray-800 backdrop-blur-xl border border-white/20"
        >
          <Moon className="h-6 w-6" />
        </button>

        <div className="w-full max-w-md relative z-10">
          {/* Main Login Card - LIGHT */}
          <div className="shadow-2xl rounded-2xl p-8 border transform transition-all duration-500 hover:shadow-3xl bg-white/80 backdrop-blur-xl border-white/20">
            {/* Header - LIGHT */}
            <div className="text-center mb-8">
              <div className="inline-flex p-4 rounded-2xl mb-4 shadow-lg bg-indigo-100">
                <Sparkles className="h-8 w-8 text-indigo-600" />
              </div>
              <h1 className="text-3xl font-bold mb-2 text-gray-900">Welcome Back</h1>
              <p className="text-lg text-gray-500">Sign in to access your notes</p>
            </div>

            {/* Login Form - LIGHT */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-900">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500/20"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-900">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500/20"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl p-4 border backdrop-blur-xl bg-red-50/80 border-red-200/50 text-red-800">
                  <p className="font-medium text-sm">{error}</p>
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/25"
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

            {/* Test Accounts Section - LIGHT */}
            <div className="mt-10 pt-8 border-t border-opacity-20">
              <h3 className="text-lg font-bold mb-6 text-center flex items-center justify-center gap-2 text-gray-900">
                <div className="p-2 rounded-lg bg-indigo-100">
                  <User className="h-5 w-5 text-indigo-600" />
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
                      className="group flex items-center space-x-4 w-full text-left p-4 rounded-xl border transition-all duration-300 hover:scale-105 transform hover:shadow-lg hover:bg-indigo-50/50 border-gray-200/50 text-gray-700 hover:text-indigo-700"
                    >
                      <div className="p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 bg-gray-100/50">
                        <IconComponent className={`h-5 w-5 ${account.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm">{account.label}</div>
                        <div className="text-xs text-gray-500">{account.email}</div>
                      </div>
                      <div className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-600">
                        Click to fill
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-4 rounded-xl border bg-indigo-50/50 border-indigo-200/50">
                <p className="text-sm text-center flex items-center justify-center gap-2 text-gray-500">
                  <Lock className="h-4 w-4" />
                  All demo accounts use password: <span className="font-mono font-semibold">"password"</span>
                </p>
              </div>
            </div>
          </div>

          {/* Footer - LIGHT */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">Secure login powered by modern encryption</p>
          </div>
        </div>
      </div>
    );
  }

  // Dark theme styles
  return (
    <div className="min-h-screen flex items-center justify-center transition-all duration-500 p-4 bg-gradient-to-br from-gray-900 via-slate-800 to-black">
      {/* Animated background elements - DARK */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 animate-pulse bg-purple-500"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 animate-pulse bg-indigo-500" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin bg-gradient-to-r from-purple-500 to-indigo-500" style={{animationDuration: '20s'}}></div>
      </div>

      {/* Theme Toggle - DARK */}
      <button
        onClick={() => setIsDark(false)}
        className="fixed top-6 right-6 z-50 p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-2xl bg-yellow-500/30 hover:bg-yellow-500/40 text-yellow-300 backdrop-blur-xl border border-white/20"
      >
        <Sun className="h-6 w-6" />
      </button>

      <div className="w-full max-w-md relative z-10">
        {/* Main Login Card - DARK */}
        <div className="shadow-2xl rounded-2xl p-8 border transform transition-all duration-500 hover:shadow-3xl bg-gray-800/80 backdrop-blur-xl border-gray-700/50">
          {/* Header - DARK */}
          <div className="text-center mb-8">
            <div className="inline-flex p-4 rounded-2xl mb-4 shadow-lg bg-purple-600/20">
              <Sparkles className="h-8 w-8 text-purple-400" />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-gray-100">Welcome Back</h1>
            <p className="text-lg text-gray-400">Sign in to access your notes</p>
          </div>

          {/* Login Form - DARK */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-100">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/20"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-100">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/20"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl p-4 border backdrop-blur-xl bg-red-900/20 border-red-700/30 text-red-200">
                <p className="font-medium text-sm">{error}</p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 transform hover:shadow-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/25"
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

          {/* Test Accounts Section - DARK */}
          <div className="mt-10 pt-8 border-t border-opacity-20">
            <h3 className="text-lg font-bold mb-6 text-center flex items-center justify-center gap-2 text-gray-100">
              <div className="p-2 rounded-lg bg-purple-600/20">
                <User className="h-5 w-5 text-purple-400" />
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
                    className="group flex items-center space-x-4 w-full text-left p-4 rounded-xl border transition-all duration-300 hover:scale-105 transform hover:shadow-lg hover:bg-gray-700/30 border-gray-700/50 text-gray-200 hover:text-white"
                  >
                    <div className="p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 bg-gray-700/50">
                      <IconComponent className={`h-5 w-5 ${account.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{account.label}</div>
                      <div className="text-xs text-gray-400">{account.email}</div>
                    </div>
                    <div className="text-xs px-2 py-1 rounded-full bg-gray-700 text-gray-300">
                      Click to fill
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 p-4 rounded-xl border bg-gray-700/20 border-gray-700/30">
              <p className="text-sm text-center flex items-center justify-center gap-2 text-gray-400">
                <Lock className="h-4 w-4" />
                All demo accounts use password: <span className="font-mono font-semibold">"password"</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer - DARK */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-400">Secure login powered by modern encryption</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;