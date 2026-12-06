// SpeakDaily - Supabase Authentication & Backend Configuration Modal

window.AuthModal = function AuthModal({ isOpen, onClose, onAuthSuccess, initialTab = 'auth' }) {
  if (!isOpen) return null;
  const { Icons } = window;

  const [activeTab, setActiveTab] = React.useState(initialTab); // 'auth' | 'config'
  const [authMode, setAuthMode] = React.useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [fullName, setFullName] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [successMsg, setSuccessMsg] = React.useState('');

  // Supabase Config State
  const initialCreds = window.SupabaseService.getCredentials();
  const [supabaseUrl, setSupabaseUrl] = React.useState(initialCreds.url);
  const [supabaseKey, setSupabaseKey] = React.useState(initialCreds.key);
  const [testResult, setTestResult] = React.useState(null);
  const [isTesting, setIsTesting] = React.useState(false);

  const isConfigured = window.SupabaseService.isConfigured();

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isConfigured) {
      setErrorMsg('Please connect your Supabase project first in the "Supabase Config" tab.');
      setActiveTab('config');
      return;
    }

    if (!email || !password) {
      setErrorMsg('Please fill in both email and password.');
      return;
    }

    setIsLoading(true);

    try {
      if (authMode === 'signup') {
        const { data, error } = await window.SupabaseService.signUp(email, password, fullName);
        if (error) throw error;
        setSuccessMsg('Account created successfully! Check your email to confirm if email confirmations are enabled.');
        if (onAuthSuccess) onAuthSuccess(data.user);
        setTimeout(() => onClose(), 1500);
      } else {
        const { data, error } = await window.SupabaseService.signIn(email, password);
        if (error) throw error;
        setSuccessMsg(`Welcome back, ${data.user?.user_metadata?.name || 'Speaker'}!`);
        if (onAuthSuccess) onAuthSuccess(data.user);
        setTimeout(() => onClose(), 1000);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestConnection = async () => {
    if (!supabaseUrl.trim() || !supabaseKey.trim()) {
      setTestResult({ success: false, error: 'Please enter both Supabase URL and Anon Key.' });
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    const result = await window.SupabaseService.testConnection(supabaseUrl, supabaseKey);
    setIsTesting(false);
    setTestResult(result);

    if (result.success) {
      window.SupabaseService.setCredentials(supabaseUrl, supabaseKey);
    }
  };

  const handleGuestDemo = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <span className="text-xl font-black">⚡</span>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">
                {activeTab === 'auth' ? 'Supabase Account' : 'Supabase Backend Setup'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {activeTab === 'auth' ? 'Cloud sync your voice logs, streaks & progress' : 'Connect PostgreSQL Database & Auth'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl text-xs font-bold">
          <button
            onClick={() => { setActiveTab('auth'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-2 rounded-xl transition-all ${
              activeTab === 'auth'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            User Authentication
          </button>
          <button
            onClick={() => { setActiveTab('config'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'config'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isConfigured ? 'bg-emerald-500' : 'bg-amber-400'}`}></span>
            <span>Supabase Config</span>
          </button>
        </div>

        {/* TAB 1: USER AUTHENTICATION */}
        {activeTab === 'auth' && (
          <div className="space-y-4">
            
            {/* Status Alert if Supabase is unconfigured */}
            {!isConfigured && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
                <Icons.AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Supabase Project Not Connected</span>
                  <span>Connect your project in the <strong>Supabase Config</strong> tab to enable cloud user accounts.</span>
                </div>
              </div>
            )}

            {/* Sub-tabs: Sign In vs Sign Up */}
            <div className="flex border-b border-slate-100 pb-2 gap-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => { setAuthMode('signin'); setErrorMsg(''); setSuccessMsg(''); }}
                className={`pb-2 border-b-2 transition-all ${
                  authMode === 'signin'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-400 hover:text-slate-700'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('signup'); setErrorMsg(''); setSuccessMsg(''); }}
                className={`pb-2 border-b-2 transition-all ${
                  authMode === 'signup'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-400 hover:text-slate-700'
                }`}
              >
                Create New Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                  {successMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {isLoading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                <span>{authMode === 'signup' ? 'Create Supabase Account' : 'Sign In with Supabase'}</span>
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={handleGuestDemo}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
              >
                Continue as Guest (Local Mode)
              </button>

              <button
                onClick={() => setActiveTab('config')}
                className="text-xs text-purple-600 hover:underline font-bold"
              >
                Configure Supabase URL →
              </button>
            </div>

          </div>
        )}

        {/* TAB 2: SUPABASE CONFIGURATION */}
        {activeTab === 'config' && (
          <div className="space-y-4">
            
            <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-blue-900 leading-relaxed">
              <span className="font-bold block mb-1">💡 Easy 2-Step Supabase Setup:</span>
              1. Paste your project's <strong>URL</strong> and <strong>Anon Key</strong> below.<br />
              2. Run the provided <code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold text-blue-800">supabase/schema.sql</code> script in your Supabase SQL Editor.
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Supabase Project URL
              </label>
              <input
                type="url"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
                placeholder="https://xyzcompany.supabase.co"
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Supabase Anon / Public Key
              </label>
              <textarea
                rows="3"
                value={supabaseKey}
                onChange={(e) => setSupabaseKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                className="w-full px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              ></textarea>
            </div>

            {/* Test Connection Button & Result */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleTestConnection}
                disabled={isTesting}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all flex items-center gap-2"
              >
                {isTesting && <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                <span>Test Connection</span>
              </button>

              {isConfigured && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <Icons.CheckCircle className="w-4 h-4" /> Connected
                </span>
              )}
            </div>

            {testResult && (
              <div className={`p-3.5 rounded-2xl text-xs font-medium ${
                testResult.success
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border border-rose-200 text-rose-800'
              }`}>
                {testResult.success ? (
                  <div>
                    <span className="font-bold block text-emerald-800">✓ {testResult.message}</span>
                    {testResult.schemaNeeded && (
                      <p className="mt-1 text-emerald-700 text-[11px]">
                        Remember to execute the SQL in <code className="bg-white px-1 py-0.5 rounded font-mono">supabase/schema.sql</code>.
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <span className="font-bold block text-rose-800">Connection Error:</span>
                    <span>{testResult.error}</span>
                  </div>
                )}
              </div>
            )}

            {/* Schema Script Reference */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <span className="font-bold text-slate-700 block">Database Schema:</span>
              <p className="text-slate-500 text-[11px]">
                The complete SQL schema with user profiles, speaking logs, flashcards, RLS security policies, and automatic signup triggers is located in:
              </p>
              <div className="p-2 rounded-xl bg-slate-200/70 font-mono text-[11px] text-slate-800 font-semibold select-all">
                supabase/schema.sql
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveTab('auth')}
                className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs transition-colors"
              >
                Go to Sign In →
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
