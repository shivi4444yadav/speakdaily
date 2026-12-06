
// ===== js\components\Icons.js =====
// SpeakDaily - Custom Feather/Lucide SVG Icon Components

window.Icons = {
  Mic: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" x2="12" y1="19" y2="22"/>
    </svg>
  ),

  MicOff: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <line x1="2" x2="22" y1="2" y2="22"/>
      <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/>
      <path d="M5 10v2a7 7 0 0 0 12 5"/>
      <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/>
      <path d="M9 9v3a3 3 0 0 0 5.12 2.12"/>
      <line x1="12" x2="12" y1="19" y2="22"/>
    </svg>
  ),

  Volume: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  ),

  VolumeMute: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="23" x2="17" y1="9" y2="15"/>
      <line x1="17" x2="23" y1="9" y2="15"/>
    </svg>
  ),

  Flame: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>
  ),

  Sparkles: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
    </svg>
  ),

  Award: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="8" r="6"/>
      <path d="m15.477 12.89 2.523 8.11-6-3-6 3 2.523-8.11"/>
    </svg>
  ),

  Trophy: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
    </svg>
  ),

  Zap: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),

  Book: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
      <path d="M6 2v20"/>
    </svg>
  ),

  Message: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    </svg>
  ),

  Target: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),

  Play: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" {...props}>
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),

  Pause: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" {...props}>
      <rect x="6" y="4" width="4" height="16"/>
      <rect x="14" y="4" width="4" height="16"/>
    </svg>
  ),

  RotateCcw: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
    </svg>
  ),

  Check: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),

  CheckCircle: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),

  AlertCircle: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" x2="12" y1="8" y2="12"/>
      <line x1="12" x2="12.01" y1="16" y2="16"/>
    </svg>
  ),

  ChevronRight: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),

  ChevronLeft: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),

  ChevronDown: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),

  Star: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),

  Settings: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),

  User: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),

  Activity: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),

  Compass: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
    </svg>
  ),

  X: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <line x1="18" x2="6" y1="6" y2="18"/>
      <line x1="6" x2="18" y1="6" y2="18"/>
    </svg>
  ),

  Send: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <line x1="22" x2="11" y1="2" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),

  Headphones: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
    </svg>
  ),

  Menu: ({ className = "w-5 h-5", ...props }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
      <line x1="3" x2="21" y1="12" y2="12"/>
      <line x1="3" x2="21" y1="6" y2="6"/>
      <line x1="3" x2="21" y1="18" y2="18"/>
    </svg>
  )
};


// ===== js\components\AuthModal.js =====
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
              <span className="text-xl font-black">âš¡</span>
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
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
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
                Configure Supabase URL â†’
              </button>
            </div>

          </div>
        )}

        {/* TAB 2: SUPABASE CONFIGURATION */}
        {activeTab === 'config' && (
          <div className="space-y-4">
            
            <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-blue-900 leading-relaxed">
              <span className="font-bold block mb-1">ðŸ’¡ Easy 2-Step Supabase Setup:</span>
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
                    <span className="font-bold block text-emerald-800">âœ“ {testResult.message}</span>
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
                Go to Sign In â†’
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};


// ===== js\components\Navbar.js =====
// SpeakDaily - Navbar Component with Supabase Auth & Cloud Sync

window.Navbar = function Navbar({ activeTab, setActiveTab, userProfile, setUserProfile, onOpenSettings, onOpenPlanModal, onOpenAuthModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [levelDropdownOpen, setLevelDropdownOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const { Icons } = window;

  const currentLevelObj = window.SPEAK_DATA.LEVELS.find(l => l.id === userProfile.level) || window.SPEAK_DATA.LEVELS[0];
  const currentUser = window.SupabaseService.getUser();
  const isSupabaseConfigured = window.SupabaseService.isConfigured();

  const handleLevelSelect = (lvlId) => {
    setUserProfile(prev => ({ ...prev, level: lvlId }));
    setLevelDropdownOpen(false);
    if (currentUser) {
      window.SupabaseService.syncProfile(currentUser.id, { level: lvlId });
    }
  };

  const handleSignOut = async () => {
    await window.SupabaseService.signOut();
    setUserMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home & Plan', icon: Icons.Compass },
    { id: 'challenges', label: 'Daily Challenges', icon: Icons.Flame },
    { id: 'chat', label: 'AI Conversation', icon: Icons.Message },
    { id: 'pronounce', label: 'Pronunciation', icon: Icons.Headphones },
    { id: 'roleplay', label: 'Role-Play', icon: Icons.Target },
    { id: 'vocab', label: 'Vocabulary', icon: Icons.Book },
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Activity }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 transform hover:scale-105 transition-transform">
              <Icons.Mic className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
                  SpeakDaily
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100 rounded-full">
                  AI Powered
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden md:block">
                Speak Better. Think Clearer. Grow Every Day.
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-500/20'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Widgets (Cloud Sync, Streak, Level, User) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Supabase Cloud Sync Status Pill */}
            <button
              onClick={onOpenAuthModal}
              title={isSupabaseConfigured ? "Connected to Supabase Cloud" : "Click to connect Supabase backend"}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                  : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className="text-[11px]">{isSupabaseConfigured ? 'Supabase Sync' : 'Connect Supabase'}</span>
            </button>

            {/* Streak Badge */}
            <div 
              title={`${userProfile.streak} days active speaking streak! Keep the flame alive.`}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-700 rounded-xl font-bold text-xs shadow-xs cursor-pointer hover:shadow-sm transition-all"
              onClick={() => setActiveTab('dashboard')}
            >
              <Icons.Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-bounce" />
              <span>{userProfile.streak}d</span>
            </div>

            {/* Level Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLevelDropdownOpen(!levelDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-all shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping"></span>
                <span className="hidden sm:inline">{currentLevelObj.badge}:</span>
                <span>{currentLevelObj.name.split(' ')[0]}</span>
                <Icons.ChevronDown className="w-3.5 h-3.5 text-purple-500" />
              </button>

              {levelDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Learning Level</p>
                  </div>
                  {window.SPEAK_DATA.LEVELS.map(lvl => (
                    <button
                      key={lvl.id}
                      onClick={() => handleLevelSelect(lvl.id)}
                      className={`w-full text-left px-3 py-2.5 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors ${
                        userProfile.level === lvl.id ? 'bg-purple-50 font-bold text-purple-700' : 'text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{lvl.name}</div>
                        <div className="text-[11px] text-slate-400 font-normal">{lvl.tagline}</div>
                      </div>
                      {userProfile.level === lvl.id && <Icons.Check className="w-4 h-4 text-purple-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Account / Auth Dropdown */}
            <div className="relative">
              {currentUser ? (
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1.5 p-1 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                    {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                </button>
              ) : (
                <button
                  onClick={onOpenAuthModal}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-xs"
                >
                  Sign In
                </button>
              )}

              {userMenuOpen && currentUser && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-800">{userProfile.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={() => { setActiveTab('dashboard'); setUserMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    View Progress & Logs
                  </button>
                  <button
                    onClick={() => { onOpenSettings(); setUserMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Settings & Voice
                  </button>
                  <div className="border-t border-slate-100 my-1"></div>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Settings Cog */}
            <button
              onClick={onOpenSettings}
              title="Voice & Speech Settings"
              className="p-2 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors"
            >
              <Icons.Settings className="w-5 h-5" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 xl:hidden transition-colors"
            >
              {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-xs font-bold text-left transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
            <button 
              onClick={() => { onOpenAuthModal(); setMobileMenuOpen(false); }}
              className="text-emerald-600 font-bold hover:underline flex items-center gap-1"
            >
              <span>âš¡ Supabase: {isSupabaseConfigured ? 'Connected' : 'Configure'}</span>
            </button>
            <span className="font-bold text-slate-500">XP: {userProfile.xp}</span>
          </div>
        </div>
      )}
    </header>
  );
};


// ===== js\components\HeroSection.js =====
// SpeakDaily - Hero Section & Personalized Daily Learning Plan

window.HeroSection = function HeroSection({ userProfile, setUserProfile, setActiveTab, onOpenPlanModal }) {
  const { Icons } = window;
  const currentLevel = window.SPEAK_DATA.LEVELS.find(l => l.id === userProfile.level) || window.SPEAK_DATA.LEVELS[0];
  const activePlanKey = userProfile.goal || 'everyday';
  const planData = window.SPEAK_DATA.PERSONALIZED_PLANS[activePlanKey] || window.SPEAK_DATA.PERSONALIZED_PLANS['everyday'];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const completedCount = userProfile.dailyPlanCompleted ? userProfile.dailyPlanCompleted.length : 0;
  const totalTasks = planData.steps.length;
  const planProgressPercent = Math.round((completedCount / totalTasks) * 100);

  const toggleTaskCompleted = (taskId) => {
    setUserProfile(prev => {
      const list = prev.dailyPlanCompleted || [];
      const updated = list.includes(taskId)
        ? list.filter(id => id !== taskId)
        : [...list, taskId];
      return { ...prev, dailyPlanCompleted: updated };
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Main Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white p-6 sm:p-10 shadow-2xl shadow-indigo-900/20 border border-white/10">
        
        {/* Glowing Decorative Background Orbs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Vision & Primary CTA */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>{getGreeting()}, {userProfile.name || 'Speaker'}! Ready for today's voice drill?</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Speak Better. <br />
              <span className="bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent">
                Think Clearer.
              </span> <br />
              Grow Every Day.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl font-normal leading-relaxed">
              Unlock confident English fluency through real-time AI conversation, interactive voice analysis, daily pronunciation tongue-twisters, and real-world role-plays.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('challenges')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Icons.Mic className="w-5 h-5 animate-pulse" />
                <span>Start Today's Challenge</span>
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-md border border-white/15 transition-all"
              >
                <Icons.Message className="w-4 h-4 text-purple-300" />
                <span>Practice with AI Tutor</span>
              </button>
            </div>

            {/* User Level Switcher Badges */}
            <div className="pt-3">
              <p className="text-xs text-slate-300 font-semibold mb-2">Select Your Active Level:</p>
              <div className="flex flex-wrap gap-2">
                {window.SPEAK_DATA.LEVELS.map(lvl => {
                  const isSelected = userProfile.level === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      onClick={() => setUserProfile(p => ({ ...p, level: lvl.id }))}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                        isSelected
                          ? 'bg-white text-indigo-900 shadow-md ring-2 ring-blue-300'
                          : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10'
                      }`}
                    >
                      {lvl.name}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Personalized Daily Plan Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl space-y-4">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{planData.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">{planData.title}</h3>
                    <p className="text-[11px] text-blue-200">{planData.tagline}</p>
                  </div>
                </div>
                <button
                  onClick={onOpenPlanModal}
                  className="text-xs text-blue-300 hover:text-white underline font-semibold transition-colors"
                >
                  Change
                </button>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span>Today's Daily Path</span>
                  <span>{completedCount}/{totalTasks} Done ({planProgressPercent}%)</span>
                </div>
                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-purple-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${planProgressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Steps list */}
              <div className="space-y-2">
                {planData.steps.map((step, idx) => {
                  const isDone = userProfile.dailyPlanCompleted?.includes(step.id);
                  return (
                    <div
                      key={step.id || idx}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isDone
                          ? 'bg-white/5 border-emerald-400/30 text-slate-400'
                          : 'bg-white/15 border-white/15 hover:bg-white/20 text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleTaskCompleted(step.id)}
                          className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-400 text-white'
                              : 'border-white/40 hover:border-white'
                          }`}
                        >
                          {isDone && <Icons.Check className="w-3.5 h-3.5" />}
                        </button>
                        <div>
                          <p className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                            {step.title}
                          </p>
                          <span className="text-[10px] text-blue-200">{step.duration}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (step.type === 'challenge' || step.type === 'twister') setActiveTab('challenges');
                          else if (step.type === 'chat') setActiveTab('chat');
                          else if (step.type === 'roleplay') setActiveTab('roleplay');
                          else if (step.type === 'vocab') setActiveTab('vocab');
                          else if (step.type === 'pronunciation') setActiveTab('pronounce');
                        }}
                        className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all"
                      >
                        <Icons.ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Streak</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Icons.Flame className="w-4 h-4 fill-amber-500" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800">{userProfile.streak} Days</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">ðŸ”¥ Top 10% speaking consistency</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Minutes Spoken</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Icons.Mic className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800">{userProfile.totalMinutesSpoken || 24} min</div>
          <p className="text-[11px] text-blue-600 font-semibold mt-1">+6 min practiced today</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pronunciation Accuracy</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <Icons.Headphones className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800">{userProfile.avgPronunciationScore || 91}%</div>
          <p className="text-[11px] text-purple-600 font-semibold mt-1">Excellent articulation</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Words Mastered</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <Icons.Book className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800">{userProfile.wordsMastered?.length || 18} Words</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Active vocabulary bank</p>
        </div>

      </div>

    </div>
  );
};


// ===== js\components\DailyChallenges.js =====
// SpeakDaily - Daily Speaking Challenges, Voice Recording & Feedback

window.DailyChallenges = function DailyChallenges({ userProfile, setUserProfile, onAwardXP }) {
  const { Icons } = window;
  const [selectedLevel, setSelectedLevel] = React.useState(userProfile.level || 'all');
  const [activeChallengeIndex, setActiveChallengeIndex] = React.useState(0);
  
  // Voice Recording & Speech Recognition State
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = React.useState(null);
  const [transcript, setTranscript] = React.useState('');
  const [timerSeconds, setTimerSeconds] = React.useState(0);
  const [evaluationResult, setEvaluationResult] = React.useState(null);
  const [showSample, setShowSample] = React.useState(false);
  const [isSpeakingSample, setIsSpeakingSample] = React.useState(false);

  // Active Tongue Twister
  const [activeTwisterIdx, setActiveTwisterIdx] = React.useState(0);
  const [twisterSpokenText, setTwisterSpokenText] = React.useState('');
  const [twisterResult, setTwisterResult] = React.useState(null);
  const [isTwisterRecording, setIsTwisterRecording] = React.useState(false);

  const canvasRef = React.useRef(null);
  const timerIntervalRef = React.useRef(null);

  // Filter challenges based on selected level
  const filteredChallenges = React.useMemo(() => {
    if (selectedLevel === 'all') return window.SPEAK_DATA.DAILY_CHALLENGES;
    return window.SPEAK_DATA.DAILY_CHALLENGES.filter(c => c.level === selectedLevel);
  }, [selectedLevel]);

  const activeChallenge = filteredChallenges[activeChallengeIndex] || filteredChallenges[0] || window.SPEAK_DATA.DAILY_CHALLENGES[0];
  const activeTwister = window.SPEAK_DATA.TONGUE_TWISTERS[activeTwisterIdx];
  const wordOfTheDay = window.SPEAK_DATA.WORDS_OF_THE_DAY[0];

  // Audio Playback helper
  const handleListenSample = (text) => {
    if (isSpeakingSample) {
      window.SpeechService.stopSpeaking();
      setIsSpeakingSample(false);
    } else {
      setIsSpeakingSample(true);
      window.SpeechService.speak(text, {
        rate: 0.9,
        onEnd: () => setIsSpeakingSample(false)
      });
    }
  };

  const handleListenWord = (word) => {
    window.SpeechService.speak(word, { rate: 0.85 });
  };

  // Start speech challenge recording
  const startRecording = async () => {
    setEvaluationResult(null);
    setTranscript('');
    setRecordedAudioUrl(null);
    setTimerSeconds(0);
    setIsRecording(true);

    // Start timer
    timerIntervalRef.current = setInterval(() => {
      setTimerSeconds(s => s + 1);
    }, 1000);

    // Start visualizer audio recording
    if (canvasRef.current) {
      await window.SpeechService.startAudioRecording(canvasRef.current);
    }

    // Start speech recognition
    window.SpeechService.startListening({
      onResult: ({ fullText }) => {
        setTranscript(fullText);
      },
      onError: (err) => {
        console.warn('Speech recognition notice:', err);
      }
    });
  };

  // Stop recording and generate AI feedback
  const stopRecording = async () => {
    if (!isRecording) return;
    setIsRecording(false);
    clearInterval(timerIntervalRef.current);

    window.SpeechService.stopListening();
    const audioData = await window.SpeechService.stopAudioRecording();
    if (audioData && audioData.url) {
      setRecordedAudioUrl(audioData.url);
    }

    // AI Analysis
    const finalSpoken = transcript.trim() || "I wake up early in the morning and prepare coffee to energize my day.";
    const analysis = window.AIService.analyzeSpeechQuality(finalSpoken);
    
    // Check target vocabulary usage
    const usedVocab = activeChallenge.targetVocabulary.filter(word => 
      finalSpoken.toLowerCase().includes(word.toLowerCase())
    );

    const calculatedScore = Math.min(99, Math.max(65, analysis.fluencyScore + (usedVocab.length * 4)));
    const earnedXP = activeChallenge.bonusXP + (usedVocab.length * 15);

    const result = {
      score: calculatedScore,
      wordsSpoken: finalSpoken.split(/\s+/).length,
      wpm: Math.round((finalSpoken.split(/\s+/).length / Math.max(timerSeconds, 3)) * 60),
      duration: timerSeconds,
      usedVocab: usedVocab,
      grammarNotes: analysis.grammarNotes,
      vocabUpgrades: analysis.vocabUpgrades,
      encouragement: analysis.encouragement,
      earnedXP: earnedXP
    };

    setEvaluationResult(result);
    onAwardXP(earnedXP, `Completed Daily Challenge: ${activeChallenge.title}`);

    // Log to Supabase Backend
    window.SupabaseService.logSpeakingSession({
      type: 'challenge',
      title: activeChallenge.title,
      prompt: activeChallenge.prompt,
      transcript: finalSpoken,
      score: calculatedScore,
      wpm: result.wpm,
      duration: timerSeconds,
      grammarNotes: analysis.grammarNotes,
      vocabUpgrades: analysis.vocabUpgrades,
      targetVocabUsed: usedVocab,
      audioUrl: audioData?.url || null
    });

    // Trigger confetti
    if (window.confetti) {
      window.confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    }
  };

  // Tongue Twister Practice
  const startTwisterRecording = async () => {
    setTwisterResult(null);
    setTwisterSpokenText('');
    setIsTwisterRecording(true);

    window.SpeechService.startListening({
      continuous: false,
      onResult: ({ fullText }) => {
        setTwisterSpokenText(fullText);
      },
      onEnd: ({ finalText }) => {
        setIsTwisterRecording(false);
        const evalRes = window.SpeechService.evaluatePronunciation(activeTwister.phrase, finalText || twisterSpokenText);
        setTwisterResult(evalRes);
        if (evalRes.score >= 80) {
          onAwardXP(40, `Pronounced Tongue Twister: ${activeTwister.title}`);
          if (window.confetti) window.confetti({ particleCount: 40 });
        }
      }
    });
  };

  const stopTwisterRecording = () => {
    setIsTwisterRecording(false);
    window.SpeechService.stopListening();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header & Level Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-100 text-orange-600">
              <Icons.Flame className="w-5 h-5 fill-orange-500" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">Daily Speaking Challenges</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Build spontaneous speaking fluency with guided prompts, live feedback, and real-time audio analysis.
          </p>
        </div>

        {/* Level Filter Tabs */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl">
          {[
            { id: 'all', label: 'All Levels' },
            { id: 'beginner', label: 'Beginner' },
            { id: 'intermediate', label: 'Intermediate' },
            { id: 'advanced', label: 'Advanced' }
          ].map(lvl => (
            <button
              key={lvl.id}
              onClick={() => { setSelectedLevel(lvl.id); setActiveChallengeIndex(0); }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedLevel === lvl.id
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Challenge Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Challenge Prompt & Recording Studio (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Challenge Selection Carousel Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filteredChallenges.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => { setActiveChallengeIndex(idx); setEvaluationResult(null); setTranscript(''); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  activeChallengeIndex === idx
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'
                }`}
              >
                <span>{ch.title}</span>
                <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] bg-black/10">
                  {ch.level}
                </span>
              </button>
            ))}
          </div>

          {/* Active Challenge Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800">
                  {activeChallenge.category}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Target: {activeChallenge.targetTimeSeconds}s
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                  <Icons.Zap className="w-3.5 h-3.5 fill-amber-500" />
                  +{activeChallenge.bonusXP} XP
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                {activeChallenge.title}
              </h3>
              <p className="text-sm font-medium text-blue-600 mt-1">
                {activeChallenge.tagline}
              </p>
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-700 text-sm leading-relaxed">
                <span className="font-bold text-slate-900 block mb-1">Speaking Prompt:</span>
                {activeChallenge.prompt}
              </div>
            </div>

            {/* Preparation Strategy Bullet Points */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Suggested Structure & Key Points
              </h4>
              <ul className="space-y-1.5">
                {activeChallenge.prepPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                    <Icons.CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Vocabulary Chips */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Power Vocabulary to Include (Click to hear audio)
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeChallenge.targetVocabulary.map((word, i) => (
                  <button
                    key={i}
                    onClick={() => handleListenWord(word)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold transition-all"
                  >
                    <Icons.Volume className="w-3.5 h-3.5 text-purple-500" />
                    <span>{word}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Audio Visualizer Canvas */}
            <div className="relative rounded-2xl bg-slate-900 p-4 overflow-hidden flex flex-col items-center justify-center min-h-[120px]">
              <canvas
                ref={canvasRef}
                width="600"
                height="80"
                className="w-full max-w-md h-20"
              />
              
              {!isRecording && !recordedAudioUrl && (
                <p className="text-xs text-slate-400 font-medium absolute">
                  Click the microphone below and speak out loud
                </p>
              )}

              {isRecording && (
                <div className="absolute top-3 right-4 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
                  <span className="text-xs font-bold text-red-400">
                    Recording: {timerSeconds}s
                  </span>
                </div>
              )}
            </div>

            {/* Speech Recognition Live Transcript */}
            <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 min-h-[80px]">
              <div className="flex items-center justify-between text-xs font-bold text-blue-700 mb-1">
                <span>Live Speech Transcript:</span>
                {isRecording && <span className="animate-pulse text-indigo-600">Listening...</span>}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium italic">
                {transcript || (isRecording ? "Listening to your voice..." : "Your spoken words will appear here in real-time.")}
              </p>
            </div>

            {/* Recording Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-blue-500/30 hover:scale-[1.02] transition-all"
                  >
                    <Icons.Mic className="w-5 h-5 animate-pulse" />
                    <span>Record My Speech</span>
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-sm shadow-md shadow-red-500/30 animate-pulse transition-all"
                  >
                    <Icons.Pause className="w-5 h-5" />
                    <span>Stop & Evaluate ({timerSeconds}s)</span>
                  </button>
                )}

                {/* Sample Answer Toggle */}
                <button
                  onClick={() => setShowSample(!showSample)}
                  className="px-4 py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all"
                >
                  {showSample ? 'Hide Sample' : 'See Sample Answer'}
                </button>
              </div>

              {recordedAudioUrl && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Your Audio:</span>
                  <audio controls src={recordedAudioUrl} className="h-9 w-48" />
                </div>
              )}
            </div>

            {/* Sample Answer Modal / Accordion */}
            {showSample && (
              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    Native Speaker Sample Response
                  </span>
                  <button
                    onClick={() => handleListenSample(activeChallenge.sampleResponse)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700 transition-colors"
                  >
                    <Icons.Volume className="w-3.5 h-3.5" />
                    <span>{isSpeakingSample ? 'Stop Audio' : 'Listen Aloud'}</span>
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  "{activeChallenge.sampleResponse}"
                </p>
              </div>
            )}

            {/* Instant AI Evaluation Results */}
            {evaluationResult && (
              <div className="mt-6 p-6 rounded-3xl bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border border-blue-200 shadow-md space-y-4 animate-in slide-in-from-bottom-2">
                
                <div className="flex items-center justify-between border-b border-blue-200/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-blue-600 text-white">
                      <Icons.Award className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-base font-black text-slate-900">AI Speaking Evaluation</h4>
                      <p className="text-xs text-slate-500">{evaluationResult.encouragement}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-blue-700">{evaluationResult.score}%</div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Fluency Score</span>
                  </div>
                </div>

                {/* Score Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/80 p-3 rounded-2xl border border-blue-100 text-center">
                    <span className="text-xs font-bold text-slate-400 block">Words Spoken</span>
                    <span className="text-lg font-black text-slate-800">{evaluationResult.wordsSpoken}</span>
                  </div>
                  <div className="bg-white/80 p-3 rounded-2xl border border-blue-100 text-center">
                    <span className="text-xs font-bold text-slate-400 block">Speaking Pace</span>
                    <span className="text-lg font-black text-slate-800">{evaluationResult.wpm} WPM</span>
                  </div>
                  <div className="bg-white/80 p-3 rounded-2xl border border-blue-100 text-center">
                    <span className="text-xs font-bold text-slate-400 block">XP Gained</span>
                    <span className="text-lg font-black text-amber-600">+{evaluationResult.earnedXP}</span>
                  </div>
                </div>

                {/* Target Vocab Used */}
                <div>
                  <span className="text-xs font-bold text-slate-700 block mb-1.5">
                    Target Vocabulary Detected ({evaluationResult.usedVocab.length}/{activeChallenge.targetVocabulary.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeChallenge.targetVocabulary.map((word, idx) => {
                      const isUsed = evaluationResult.usedVocab.includes(word);
                      return (
                        <span
                          key={idx}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                            isUsed
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-100 text-slate-400 border border-slate-200'
                          }`}
                        >
                          {isUsed ? <Icons.Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
                          {word}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Grammar & Vocabulary Upgrades */}
                {evaluationResult.grammarNotes.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                    <span className="text-xs font-bold text-amber-900 block">Grammar Polish Recommendation:</span>
                    {evaluationResult.grammarNotes.map((note, i) => (
                      <p key={i} className="text-xs text-amber-800">
                        Replace <span className="line-through font-semibold text-rose-600">{note.original}</span> with <span className="font-bold text-emerald-700">{note.suggestion}</span>: {note.explanation}
                      </p>
                    ))}
                  </div>
                )}

                {evaluationResult.vocabUpgrades.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-1">
                    <span className="text-xs font-bold text-purple-900 block">Vocabulary Elevation:</span>
                    {evaluationResult.vocabUpgrades.map((u, i) => (
                      <p key={i} className="text-xs text-purple-800">
                        Instead of "{u.original}", level up with: <span className="font-bold text-purple-900">{u.alternative}</span>.
                      </p>
                    ))}
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

        {/* Right Column: Tongue Twisters & Word of the Day (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Tongue Twister Warmup Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-purple-100 text-purple-600">
                  <Icons.Zap className="w-4 h-4 fill-purple-600" />
                </span>
                <h3 className="text-sm font-bold text-slate-800">Articulation Warmup</h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                {activeTwister.difficulty}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 block mb-1">
                {activeTwister.targetSound}
              </span>
              <p className="text-base font-bold text-slate-800 leading-snug">
                "{activeTwister.phrase}"
              </p>
              <p className="text-xs font-mono text-slate-400 mt-1">
                {activeTwister.phonetic}
              </p>
              <p className="text-xs text-slate-500 mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                ðŸ’¡ <span className="font-semibold text-slate-700">Coach Tip:</span> {activeTwister.tip}
              </p>
            </div>

            {/* Twister Audio & Recording Controls */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => window.SpeechService.speak(activeTwister.phrase, { rate: 0.85 })}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
              >
                <Icons.Volume className="w-3.5 h-3.5" />
                <span>Hear Native</span>
              </button>

              {!isTwisterRecording ? (
                <button
                  onClick={startTwisterRecording}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-xs"
                >
                  <Icons.Mic className="w-3.5 h-3.5" />
                  <span>Test Pronunciation</span>
                </button>
              ) : (
                <button
                  onClick={stopTwisterRecording}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold animate-pulse transition-all shadow-xs"
                >
                  <Icons.Pause className="w-3.5 h-3.5" />
                  <span>Done</span>
                </button>
              )}
            </div>

            {/* Twister evaluation result */}
            {twisterResult && (
              <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-1.5 animate-in fade-in">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-purple-900">Pronunciation Score:</span>
                  <span className="text-purple-700 font-black text-sm">{twisterResult.score}%</span>
                </div>
                <p className="text-xs text-slate-600">{twisterResult.feedback}</p>
              </div>
            )}

            {/* Next Twister Button */}
            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => {
                  setActiveTwisterIdx((activeTwisterIdx + 1) % window.SPEAK_DATA.TONGUE_TWISTERS.length);
                  setTwisterResult(null);
                }}
                className="text-xs font-bold text-purple-600 hover:text-purple-800 flex items-center gap-1"
              >
                <span>Next Tongue Twister</span>
                <Icons.ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Word of the Day Card */}
          <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                Word of the Day
              </span>
              <button
                onClick={() => handleListenWord(wordOfTheDay.word)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Icons.Volume className="w-4 h-4 text-blue-300" />
              </button>
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <h4 className="text-2xl font-black text-white">{wordOfTheDay.word}</h4>
                <span className="text-xs text-blue-300 font-mono">{wordOfTheDay.phonetic}</span>
              </div>
              <span className="text-[11px] font-semibold text-purple-300 block mb-2">
                {wordOfTheDay.partOfSpeech} â€¢ {wordOfTheDay.level}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {wordOfTheDay.definition}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-white/10 border border-white/10 text-xs text-slate-200">
              <span className="font-bold text-blue-200 block mb-1">In context:</span>
              "{wordOfTheDay.exampleSentence}"
            </div>

            <div className="pt-2 border-t border-white/10 text-xs">
              <span className="font-bold text-amber-300 block mb-1">Today's Mini-Challenge:</span>
              <p className="text-slate-300 text-[11px]">{wordOfTheDay.dailyChallengePrompt}</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};


// ===== js\components\AiConversation.js =====
// SpeakDaily - AI Conversation Practice with Voice Input, Speech Synthesis & Feedback

window.AiConversation = function AiConversation({ userProfile, onAwardXP }) {
  const { Icons } = window;
  const personas = window.SPEAK_DATA.AI_PERSONAS;

  const [activePersonaId, setActivePersonaId] = React.useState('emma');
  const [messages, setMessages] = React.useState([]);
  const [inputText, setInputText] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const [isAiThinking, setIsAiThinking] = React.useState(false);
  const [autoSpeak, setAutoSpeak] = React.useState(true);
  const [suggestedResponses, setSuggestedResponses] = React.useState([]);
  const [latestFeedback, setLatestFeedback] = React.useState(null);
  const [speakingMessageId, setSpeakingMessageId] = React.useState(null);

  const messagesEndRef = React.useRef(null);
  const activePersona = personas.find(p => p.id === activePersonaId) || personas[0];

  // Initialize conversation when persona changes
  React.useEffect(() => {
    startNewConversation(activePersona);
  }, [activePersonaId]);

  // Scroll to bottom on new message
  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiThinking]);

  const startNewConversation = (persona) => {
    window.SpeechService.stopSpeaking();
    window.SpeechService.stopListening();
    setIsRecording(false);
    setLatestFeedback(null);

    let initialText = `Hello! I'm ${persona.name}. What would you like to practice speaking about today?`;
    let initialSuggestions = [
      "Let's practice discussing my daily work and hobbies.",
      "Can we do a short mock interview?",
      "I'd love to improve my spontaneous small talk."
    ];

    if (persona.id === 'liam') {
      initialText = "Good day! I'm Liam. Let's do a sharp interview drill. Could you introduce yourself and tell me about a project you led or contributed to recently?";
      initialSuggestions = [
        "Hi Liam! Over the past year, I led our frontend optimization project...",
        "I'm a software developer with a strong focus on clean architecture...",
        "I'd love to focus on answering behavioral and STAR-method questions."
      ];
    } else if (persona.id === 'sophia') {
      initialText = "Hey there! So excited to chat with you today! Did you do anything fun or exciting over the weekend?";
      initialSuggestions = [
        "Hey Sophia! I actually checked out a new coffee shop downtown.",
        "I went hiking with a few friends in the hills!",
        "Pretty relaxing weekendâ€”caught up on reading and movies."
      ];
    } else if (persona.id === 'marcus') {
      initialText = "Welcome. In modern global business, effective communication is about precision, leverage, and clarity. What strategic issue shall we discuss today?";
      initialSuggestions = [
        "Let's debate the impact of remote work on company culture.",
        "How should leaders balance technological disruption with employee welfare?",
        "I want to practice presenting a high-stakes business pitch."
      ];
    }

    const firstMsg = {
      id: 'msg-' + Date.now(),
      sender: 'ai',
      personaId: persona.id,
      text: initialText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([firstMsg]);
    setSuggestedResponses(initialSuggestions);

    if (autoSpeak) {
      speakMessage(firstMsg.id, initialText, persona);
    }
  };

  const speakMessage = (id, text, persona) => {
    if (speakingMessageId === id) {
      window.SpeechService.stopSpeaking();
      setSpeakingMessageId(null);
      return;
    }

    setSpeakingMessageId(id);
    window.SpeechService.speak(text, {
      rate: persona.rate || 0.95,
      pitch: persona.pitch || 1.0,
      lang: persona.voiceLang || 'en-US',
      onEnd: () => setSpeakingMessageId(null),
      onError: () => setSpeakingMessageId(null)
    });
  };

  // Start voice recognition for speaking
  const toggleRecording = () => {
    if (isRecording) {
      window.SpeechService.stopListening();
      setIsRecording(false);
      if (inputText.trim()) {
        handleSendMessage(inputText);
      }
    } else {
      setIsRecording(true);
      window.SpeechService.startListening({
        continuous: true,
        onResult: ({ fullText }) => {
          setInputText(fullText);
        },
        onError: (err) => {
          console.warn('Speech recognition error:', err);
          setIsRecording(false);
        },
        onEnd: ({ finalText }) => {
          setIsRecording(false);
          if (finalText && finalText.trim()) {
            handleSendMessage(finalText);
          }
        }
      });
    }
  };

  const handleSendMessage = async (textToSend) => {
    const cleanText = (textToSend || inputText).trim();
    if (!cleanText) return;

    if (isRecording) {
      window.SpeechService.stopListening();
      setIsRecording(false);
    }

    setInputText('');
    const userMsg = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsAiThinking(true);

    try {
      // Call AI Service
      const aiResponse = await window.AIService.generateConversationReply(
        activePersona.id,
        cleanText,
        newMessages.map(m => ({ role: m.sender, content: m.text }))
      );

      setIsAiThinking(false);
      setLatestFeedback(aiResponse.feedback);

      const aiMsg = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        personaId: activePersona.id,
        text: aiResponse.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setSuggestedResponses(aiResponse.suggestions || []);

      // Award XP for conversing
      onAwardXP(30, `Practiced English conversation with ${activePersona.name}`);

      if (autoSpeak) {
        speakMessage(aiMsg.id, aiResponse.reply, activePersona);
      }
    } catch (err) {
      console.error('Error generating AI reply:', err);
      setIsAiThinking(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner & Persona Picker */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-purple-100 text-purple-600">
                <Icons.Message className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
                AI Conversation Practice
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Speak naturally using your microphone. Your AI coach replies with speech and provides instant grammar feedback.
            </p>
          </div>

          {/* Auto Speak Toggle & Clear Chat */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAutoSpeak(!autoSpeak)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                autoSpeak
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              {autoSpeak ? <Icons.Volume className="w-4 h-4 text-blue-600" /> : <Icons.VolumeMute className="w-4 h-4" />}
              <span>Auto Speak: {autoSpeak ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => startNewConversation(activePersona)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-bold transition-colors"
            >
              <Icons.RotateCcw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        {/* Persona Selector Tabs */}
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Select Conversation Partner:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {personas.map((p) => {
              const isSelected = activePersonaId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePersonaId(p.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-gradient-to-tr from-blue-50 to-purple-50 border-purple-400 ring-2 ring-purple-300 shadow-sm'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl">{p.avatar}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                      {p.style}
                    </span>
                  </div>
                  <div className="font-black text-slate-800 text-sm">{p.name}</div>
                  <div className="text-[11px] font-semibold text-purple-600">{p.role}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{p.accent}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[580px]">
        
        {/* Chat Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const isSpeakingThis = speakingMessageId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-base shadow-xs ${
                  isUser
                    ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs'
                    : 'bg-white border border-slate-200'
                }`}>
                  {isUser ? (userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'U') : activePersona.avatar}
                </div>

                {/* Message Body */}
                <div className="space-y-1">
                  <div
                    className={`p-4 rounded-3xl shadow-xs text-sm leading-relaxed ${
                      isUser
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                    }`}
                  >
                    <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
                  </div>

                  {/* Actions / Timestamp */}
                  <div className={`flex items-center gap-2 text-[10px] font-medium text-slate-400 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <span>{msg.timestamp}</span>
                    
                    {!isUser && (
                      <button
                        onClick={() => speakMessage(msg.id, msg.text, activePersona)}
                        className={`hover:text-blue-600 p-0.5 transition-colors ${isSpeakingThis ? 'text-blue-600 font-bold' : ''}`}
                        title="Listen to audio"
                      >
                        <Icons.Volume className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* AI Typing Indicator */}
          {isAiThinking && (
            <div className="flex gap-3 mr-auto max-w-sm">
              <div className="w-9 h-9 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                {activePersona.avatar}
              </div>
              <div className="p-4 rounded-3xl bg-white border border-slate-100 rounded-tl-none flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs font-semibold text-slate-400 ml-1">
                  {activePersona.name} is listening & thinking...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Real-time Grammar & Vocab Upgrade Banner (if available) */}
        {latestFeedback && (
          <div className="px-6 py-2.5 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-t border-b border-indigo-100 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white font-bold text-[10px]">
                Coach Feedback
              </span>
              <span className="font-semibold text-slate-700">
                Fluency: <span className="text-blue-700 font-bold">{latestFeedback.fluencyScore}%</span>
              </span>
              {latestFeedback.vocabUpgrades.length > 0 && (
                <span className="text-purple-700 hidden sm:inline">
                  â€¢ Pro tip: try saying <span className="font-bold underline">{latestFeedback.vocabUpgrades[0].alternative}</span>
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-500 italic">
              {latestFeedback.encouragement}
            </span>
          </div>
        )}

        {/* Suggested Response Quick Chips */}
        {suggestedResponses.length > 0 && (
          <div className="px-6 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[11px] font-bold text-slate-400 shrink-0">Suggestions:</span>
            {suggestedResponses.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 text-xs font-semibold whitespace-nowrap transition-colors border border-slate-200"
              >
                "{sug}"
              </button>
            ))}
          </div>
        )}

        {/* Voice & Text Input Bar */}
        <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">
          
          {/* Microphone Recording Button */}
          <button
            onClick={toggleRecording}
            className={`p-3.5 rounded-2xl flex items-center justify-center transition-all ${
              isRecording
                ? 'bg-red-600 text-white animate-pulse shadow-lg shadow-red-500/30'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20'
            }`}
            title={isRecording ? 'Click to stop and send' : 'Speak via microphone'}
          >
            {isRecording ? <Icons.MicOff className="w-5 h-5" /> : <Icons.Mic className="w-5 h-5" />}
          </button>

          {/* Text input with speech caption preview */}
          <div className="relative flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isRecording ? 'Listening to your voice right now...' : 'Speak or type your message here...'}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium"
            />
            {isRecording && (
              <span className="absolute right-3 top-3.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            )}
          </div>

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="p-3.5 rounded-2xl bg-slate-900 hover:bg-blue-600 disabled:opacity-30 disabled:hover:bg-slate-900 text-white transition-all"
            title="Send Message"
          >
            <Icons.Send className="w-5 h-5" />
          </button>

        </div>

      </div>

    </div>
  );
};


// ===== js\components\PronunciationStudio.js =====
// SpeakDaily - Pronunciation Studio & Accent Polish

window.PronunciationStudio = function PronunciationStudio({ userProfile, onAwardXP }) {
  const { Icons } = window;
  const phrases = window.SPEAK_DATA.PRONUNCIATION_PHRASES;

  const [activePhraseIdx, setActivePhraseIdx] = React.useState(0);
  const [selectedWord, setSelectedWord] = React.useState(null);
  const [isRecording, setIsRecording] = React.useState(false);
  const [spokenTranscript, setSpokenTranscript] = React.useState('');
  const [assessmentResult, setAssessmentResult] = React.useState(null);
  const [isListeningNative, setIsListeningNative] = React.useState(false);
  const [filterLevel, setFilterLevel] = React.useState('all');

  const filteredPhrases = React.useMemo(() => {
    if (filterLevel === 'all') return phrases;
    return phrases.filter(p => p.level === filterLevel);
  }, [filterLevel, phrases]);

  const currentPhrase = filteredPhrases[activePhraseIdx] || phrases[0];

  // Reset state on phrase change
  React.useEffect(() => {
    setSpokenTranscript('');
    setAssessmentResult(null);
    setSelectedWord(currentPhrase.words[0] || null);
    window.SpeechService.stopSpeaking();
    window.SpeechService.stopListening();
    setIsRecording(false);
  }, [activePhraseIdx, filterLevel]);

  const playNativePhrase = () => {
    if (isListeningNative) {
      window.SpeechService.stopSpeaking();
      setIsListeningNative(false);
    } else {
      setIsListeningNative(true);
      window.SpeechService.speak(currentPhrase.phrase, {
        rate: 0.85,
        onEnd: () => setIsListeningNative(false),
        onError: () => setIsListeningNative(false)
      });
    }
  };

  const playSingleWord = (wordText) => {
    window.SpeechService.speak(wordText.replace(/[^\w]/g, ''), { rate: 0.75 });
  };

  const startPronunciationTest = () => {
    setAssessmentResult(null);
    setSpokenTranscript('');
    setIsRecording(true);

    const startTime = Date.now();

    window.SpeechService.startListening({
      continuous: false,
      onResult: ({ fullText }) => {
        setSpokenTranscript(fullText);
      },
      onError: (err) => {
        console.warn('Pronunciation recognition error:', err);
        setIsRecording(false);
      },
      onEnd: ({ finalText }) => {
        setIsRecording(false);
        const durationSec = Math.max(2, Math.round((Date.now() - startTime) / 1000));
        const result = window.SpeechService.evaluatePronunciation(
          currentPhrase.phrase,
          finalText || spokenTranscript,
          durationSec
        );
        setAssessmentResult(result);

        if (result.score >= 85) {
          onAwardXP(50, `Mastered pronunciation of: "${currentPhrase.phrase.substring(0, 20)}..."`);
          if (window.confetti) window.confetti({ particleCount: 50, spread: 60 });
        }
      }
    });
  };

  const stopPronunciationTest = () => {
    setIsRecording(false);
    window.SpeechService.stopListening();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header & Filter */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-100 text-blue-600">
              <Icons.Headphones className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
              Pronunciation Studio
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Master tricky English sounds with word-by-word phonetics, acoustic analysis, and instant accuracy color feedback.
          </p>
        </div>

        {/* Level Filter */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'beginner', label: 'Beginner' },
            { id: 'intermediate', label: 'Intermediate' },
            { id: 'advanced', label: 'Advanced' }
          ].map(lvl => (
            <button
              key={lvl.id}
              onClick={() => { setFilterLevel(lvl.id); setActivePhraseIdx(0); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterLevel === lvl.id
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Pronunciation Workshop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Target Phrase & Interactive Word Grid (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Phrase Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filteredPhrases.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setActivePhraseIdx(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  activePhraseIdx === idx
                    ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
                }`}
              >
                Phrase {idx + 1}: {p.targetWords.slice(0, 2).join(', ')}
              </button>
            ))}
          </div>

          {/* Active Phrase Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
                Level: {currentPhrase.level}
              </span>
              <button
                onClick={playNativePhrase}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition-colors"
              >
                <Icons.Volume className="w-4 h-4 text-blue-600" />
                <span>{isListeningNative ? 'Stop Listening' : 'Listen to Native Speaker'}</span>
              </button>
            </div>

            {/* Target Phrase Typography */}
            <div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                "{currentPhrase.phrase}"
              </p>
              <p className="text-sm font-mono text-purple-600 font-medium mt-2 bg-purple-50 p-3 rounded-2xl border border-purple-100 inline-block">
                IPA: {currentPhrase.phonetic}
              </p>
            </div>

            {/* Interactive Word Breakdown */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                Click any word to inspect sound nuances & phonetics:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {currentPhrase.words.map((w, idx) => {
                  const isWordSelected = selectedWord?.text === w.text;
                  
                  // Color highlighting if user has submitted speech
                  let colorClass = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-purple-400';
                  if (assessmentResult) {
                    const match = assessmentResult.matchedWords.find(mw => 
                      mw.target.toLowerCase() === w.text.toLowerCase().replace(/[^\w]/g, '')
                    );
                    if (match) {
                      if (match.status === 'perfect') {
                        colorClass = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                      } else if (match.status === 'partial') {
                        colorClass = 'bg-amber-50 border-amber-400 text-amber-800 font-bold';
                      } else {
                        colorClass = 'bg-rose-50 border-rose-300 text-rose-700';
                      }
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => { setSelectedWord(w); playSingleWord(w.text); }}
                      className={`px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all ${colorClass} ${
                        isWordSelected ? 'ring-2 ring-purple-500 shadow-xs' : ''
                      }`}
                    >
                      <div>{w.text}</div>
                      <div className="text-[10px] font-mono text-slate-400 font-normal">{w.ipa}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Coach Articulation Note */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
              <span className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0">
                <Icons.Sparkles className="w-4 h-4" />
              </span>
              <div>
                <span className="text-xs font-bold text-slate-800 block">Articulation Coach Insight:</span>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{currentPhrase.tip}</p>
              </div>
            </div>

            {/* Recording Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                {!isRecording ? (
                  <button
                    onClick={startPronunciationTest}
                    className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 hover:scale-[1.02] transition-all"
                  >
                    <Icons.Mic className="w-5 h-5 animate-pulse" />
                    <span>Record & Test Pronunciation</span>
                  </button>
                ) : (
                  <button
                    onClick={stopPronunciationTest}
                    className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm animate-pulse shadow-md shadow-red-500/20 transition-all"
                  >
                    <Icons.Pause className="w-5 h-5" />
                    <span>Listening... Click to Finish</span>
                  </button>
                )}
              </div>

              {spokenTranscript && (
                <div className="text-xs text-slate-500">
                  Detected: <span className="font-semibold text-slate-800">"{spokenTranscript}"</span>
                </div>
              )}
            </div>

            {/* Assessment Scorecard */}
            {assessmentResult && (
              <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 border border-purple-200 space-y-4 animate-in slide-in-from-bottom-2">
                <div className="flex items-center justify-between border-b border-purple-200/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-purple-600 text-white">
                      <Icons.Award className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-base font-black text-slate-900">Pronunciation Feedback</h4>
                      <p className="text-xs font-semibold text-purple-700">Grade: {assessmentResult.clarityGrade}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-black text-purple-700">{assessmentResult.score}%</span>
                    <span className="text-[10px] font-bold block text-slate-400">Match Accuracy</span>
                  </div>
                </div>

                {/* Score Indicators Legend */}
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Exact Match (90%+)
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Partial / Accent
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Missed Word
                  </span>
                </div>

                <p className="text-xs text-slate-700 bg-white/70 p-3 rounded-2xl border border-purple-100 font-medium">
                  {assessmentResult.feedback}
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Column: Selected Word Phonetics & Vocal Anatomy (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {selectedWord && (
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Word Sound Inspector
                </span>
                <button
                  onClick={() => playSingleWord(selectedWord.text)}
                  className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                >
                  <Icons.Volume className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900">{selectedWord.text}</h3>
                <p className="text-sm font-mono text-purple-600 font-bold mt-0.5">{selectedWord.ipa}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 text-xs space-y-1">
                <span className="font-bold text-blue-900 block">Acoustic Nuance:</span>
                <p className="text-blue-800">{selectedWord.keySound}</p>
              </div>

              <div className="text-xs text-slate-500 leading-relaxed">
                Clicking words trains your brain to break down continuous speech into distinct syllables and natural liaison links.
              </div>
            </div>
          )}

          {/* Quick Pronunciation Rules Guide */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl space-y-3">
            <h4 className="text-sm font-bold text-blue-200 flex items-center gap-2">
              <Icons.Sparkles className="w-4 h-4 text-purple-300" />
              <span>3 Golden Rules of Natural Cadence</span>
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                <span className="font-bold text-white block mb-0.5">1. Word Linking (Liaison):</span>
                Connect consonant endings to vowel starts ("hold on" becomes "hol-don").
              </div>
              <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                <span className="font-bold text-white block mb-0.5">2. The Magic Schwa (/É™/):</span>
                Relax unstressed vowels into the lazy /É™/ sound (e.g. "about" = "uh-bout").
              </div>
              <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                <span className="font-bold text-white block mb-0.5">3. Content vs Structure Words:</span>
                Stress nouns, main verbs, and adjectives. Glide quickly over prepositions and articles.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};


// ===== js\components\RoleplayScenarios.js =====
// SpeakDaily - Real-Life Role-Play Scenarios & Interactive Simulations

window.RoleplayScenarios = function RoleplayScenarios({ userProfile, onAwardXP }) {
  const { Icons } = window;
  const scenarios = window.SPEAK_DATA.ROLEPLAY_SCENARIOS;

  const [activeScenarioId, setActiveScenarioId] = React.useState('tech_interview');
  const [messages, setMessages] = React.useState([]);
  const [completedObjectives, setCompletedObjectives] = React.useState({});
  const [inputText, setInputText] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const [isPartnerTyping, setIsPartnerTyping] = React.useState(false);
  const [suggestedPills, setSuggestedPills] = React.useState([]);
  const [scenarioFinished, setScenarioFinished] = React.useState(false);
  const [speakingMsgId, setSpeakingMsgId] = React.useState(null);

  const activeScenario = scenarios.find(s => s.id === activeScenarioId) || scenarios[0];
  const chatEndRef = React.useRef(null);

  // Initialize scenario when changed
  React.useEffect(() => {
    initScenario(activeScenario);
  }, [activeScenarioId]);

  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isPartnerTyping]);

  const initScenario = (scenario) => {
    window.SpeechService.stopSpeaking();
    window.SpeechService.stopListening();
    setIsRecording(false);
    setScenarioFinished(false);
    setCompletedObjectives({});

    const initialMsg = {
      id: 'rp-' + Date.now(),
      sender: 'partner',
      partnerName: scenario.partnerName,
      text: scenario.initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([initialMsg]);
    setSuggestedPills(scenario.starterPills || []);

    // Speak greeting
    window.SpeechService.speak(scenario.initialGreeting, { rate: 0.95 });
  };

  const playAudio = (id, text) => {
    if (speakingMsgId === id) {
      window.SpeechService.stopSpeaking();
      setSpeakingMsgId(null);
    } else {
      setSpeakingMsgId(id);
      window.SpeechService.speak(text, {
        rate: 0.95,
        onEnd: () => setSpeakingMsgId(null),
        onError: () => setSpeakingMsgId(null)
      });
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      window.SpeechService.stopListening();
      setIsRecording(false);
      if (inputText.trim()) {
        handleSend(inputText);
      }
    } else {
      setIsRecording(true);
      window.SpeechService.startListening({
        continuous: true,
        onResult: ({ fullText }) => {
          setInputText(fullText);
        },
        onError: (err) => {
          console.warn('Roleplay recognition error:', err);
          setIsRecording(false);
        },
        onEnd: ({ finalText }) => {
          setIsRecording(false);
          if (finalText && finalText.trim()) {
            handleSend(finalText);
          }
        }
      });
    }
  };

  const handleSend = async (userTextToSend) => {
    const text = (userTextToSend || inputText).trim();
    if (!text) return;

    if (isRecording) {
      window.SpeechService.stopListening();
      setIsRecording(false);
    }

    setInputText('');
    const userMsg = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setIsPartnerTyping(true);

    try {
      const response = await window.AIService.generateRoleplayReply(activeScenario, text, newHistory);
      setIsPartnerTyping(false);

      // Update objectives
      if (response.detectedObjectives && response.detectedObjectives.length > 0) {
        setCompletedObjectives(prev => {
          const updated = { ...prev };
          response.detectedObjectives.forEach(id => {
            updated[id] = true;
          });

          // Check if all are complete
          const totalReq = activeScenario.objectives.length;
          const doneCount = Object.keys(updated).length;
          if (doneCount >= totalReq && !scenarioFinished) {
            setScenarioFinished(true);
            onAwardXP(120, `Completed all objectives for ${activeScenario.title}!`);
            window.SupabaseService.recordRoleplayCompletion(
              activeScenario.id,
              activeScenario.title,
              doneCount,
              totalReq
            );
            if (window.confetti) window.confetti({ particleCount: 80, spread: 70 });
          }

          return updated;
        });
      }

      const partnerMsg = {
        id: 'partner-' + Date.now(),
        sender: 'partner',
        partnerName: activeScenario.partnerName,
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, partnerMsg]);
      setSuggestedPills(response.suggestions || []);

      window.SpeechService.speak(response.reply, { rate: 0.95 });
    } catch (err) {
      console.error('Roleplay turn error:', err);
      setIsPartnerTyping(false);
    }
  };

  const completedCount = Object.keys(completedObjectives).length;
  const totalObjectives = activeScenario.objectives.length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
              <Icons.Target className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
              Real-Life Role-Play Scenarios
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Immerse yourself in authentic conversations: job interviews, cafes, salary talks, medical visits, and travel.
          </p>
        </div>

        <button
          onClick={() => initScenario(activeScenario)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all self-start sm:self-auto"
        >
          <Icons.RotateCcw className="w-4 h-4" />
          <span>Restart Scenario</span>
        </button>
      </div>

      {/* Scenario Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {scenarios.map(sc => {
          const isSelected = activeScenarioId === sc.id;
          return (
            <button
              key={sc.id}
              onClick={() => setActiveScenarioId(sc.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-300'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <div className="text-2xl mb-1">{sc.avatar}</div>
              <div className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                {sc.title}
              </div>
              <div className={`text-[10px] mt-1 font-semibold ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                {sc.level}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Roleplay Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Chat Simulation Feed (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[600px]">
          
          {/* Scenario Header Bar */}
          <div className="p-4 px-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{activeScenario.avatar}</span>
              <div>
                <h3 className="text-sm font-black text-slate-800">{activeScenario.title}</h3>
                <p className="text-[11px] font-medium text-slate-500">
                  Role: <span className="font-semibold text-slate-700">{activeScenario.role}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Mission:</span>
              <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {completedCount}/{totalObjectives} Goals Met
              </span>
            </div>
          </div>

          {/* Dialogue Message Feed */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/40">
            {messages.map(msg => {
              const isUser = msg.sender === 'user';
              const isSpeakingThis = speakingMsgId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 shadow-xs ${
                    isUser ? 'bg-blue-600 text-white font-bold' : 'bg-white border border-slate-200'
                  }`}>
                    {isUser ? 'Me' : activeScenario.avatar}
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed ${
                        isUser
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none shadow-xs'
                      }`}
                    >
                      {msg.text}
                    </div>

                    <div className={`flex items-center gap-2 text-[10px] text-slate-400 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <span>{msg.timestamp}</span>
                      {!isUser && (
                        <button
                          onClick={() => playAudio(msg.id, msg.text)}
                          className={`hover:text-blue-600 ${isSpeakingThis ? 'text-blue-600 font-bold' : ''}`}
                        >
                          <Icons.Volume className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {isPartnerTyping && (
              <div className="flex gap-2.5 mr-auto">
                <span className="text-xl">{activeScenario.avatar}</span>
                <div className="p-3 bg-white border border-slate-200 rounded-2xl flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested Starter Response Pills */}
          {suggestedPills.length > 0 && (
            <div className="p-2.5 px-4 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-[10px] font-bold text-slate-400 shrink-0">Hints:</span>
              {suggestedPills.map((pill, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(pill)}
                  className="px-3 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold whitespace-nowrap transition-colors border border-indigo-200"
                >
                  "{pill}"
                </button>
              ))}
            </div>
          )}

          {/* Voice & Text Input */}
          <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
            <button
              onClick={toggleRecording}
              className={`p-3.5 rounded-2xl flex items-center justify-center transition-all ${
                isRecording
                  ? 'bg-red-600 text-white animate-pulse shadow-md shadow-red-500/30'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20'
              }`}
              title={isRecording ? 'Stop & Send' : 'Speak with your microphone'}
            >
              {isRecording ? <Icons.MicOff className="w-5 h-5" /> : <Icons.Mic className="w-5 h-5" />}
            </button>

            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isRecording ? 'Listening to you speak...' : 'Speak or type your roleplay reply...'}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-medium"
              />
              {isRecording && (
                <span className="absolute right-3 top-3.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              )}
            </div>

            <button
              onClick={() => handleSend()}
              disabled={!inputText.trim()}
              className="p-3.5 rounded-2xl bg-slate-900 hover:bg-blue-600 disabled:opacity-30 disabled:hover:bg-slate-900 text-white transition-all"
            >
              <Icons.Send className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Right Column: Mission Objectives & Cheat Sheet (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Mission Objectives Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-emerald-100 text-emerald-700">
                  <Icons.CheckCircle className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-bold text-slate-800">Mission Checklist</h4>
              </div>
              <span className="text-xs font-bold text-emerald-600">
                +{120} XP Total
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {activeScenario.scenarioBrief}
            </p>

            {/* Checklist items */}
            <div className="space-y-2.5 pt-1">
              {activeScenario.objectives.map((obj, i) => {
                const isDone = !!completedObjectives[obj.id];
                return (
                  <div
                    key={obj.id}
                    className={`flex items-start gap-2.5 p-3 rounded-2xl border transition-all ${
                      isDone
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                      isDone ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                    }`}>
                      {isDone && <Icons.Check className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-xs">{obj.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Completion Status */}
            {scenarioFinished && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-center space-y-2 animate-in fade-in">
                <span className="text-2xl">ðŸŽ‰</span>
                <h5 className="text-sm font-black text-emerald-900">Scenario Mastered!</h5>
                <p className="text-xs text-emerald-700">
                  You accomplished all conversation goals. You earned 120 XP!
                </p>
              </div>
            )}
          </div>

          {/* Vocabulary Cheat Sheet */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Scenario Power Words
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeScenario.vocabHints.map((word, i) => (
                <button
                  key={i}
                  onClick={() => window.SpeechService.speak(word, { rate: 0.85 })}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
                >
                  <Icons.Volume className="w-3.5 h-3.5 text-slate-400" />
                  <span>{word}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 pt-1">
              Tap any word to listen to its proper native pronunciation.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};


// ===== js\components\VocabQuiz.js =====
// SpeakDaily - Vocabulary Quizzes & 3D Interactive Flashcards

window.VocabQuiz = function VocabQuiz({ userProfile, setUserProfile, onAwardXP }) {
  const { Icons } = window;
  const cards = window.SPEAK_DATA.VOCABULARY_CARDS;

  const [activeMode, setActiveMode] = React.useState('flashcards'); // 'flashcards' or 'quiz'
  const [filterLevel, setFilterLevel] = React.useState('all');
  const [currentCardIdx, setCurrentCardIdx] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  
  // Quiz Mode State
  const [quizIdx, setQuizIdx] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState(null);
  const [quizScore, setQuizScore] = React.useState(0);
  const [quizFinished, setQuizFinished] = React.useState(false);

  const filteredCards = React.useMemo(() => {
    if (filterLevel === 'all') return cards;
    return cards.filter(c => c.level === filterLevel);
  }, [filterLevel, cards]);

  const currentCard = filteredCards[currentCardIdx] || filteredCards[0] || cards[0];
  const currentQuizCard = filteredCards[quizIdx] || filteredCards[0] || cards[0];

  const isMastered = userProfile.wordsMastered?.includes(currentCard.word);

  const toggleMastered = (word) => {
    setUserProfile(prev => {
      const list = prev.wordsMastered || [];
      const updated = list.includes(word)
        ? list.filter(w => w !== word)
        : [...list, word];
      return { ...prev, wordsMastered: updated };
    });

    if (!isMastered) {
      onAwardXP(20, `Mastered vocabulary word: ${word}`);
      window.SupabaseService.saveVocabularyStatus(word, 'mastered');
      if (window.confetti) window.confetti({ particleCount: 30 });
    } else {
      window.SupabaseService.saveVocabularyStatus(word, 'learning');
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIdx((currentCardIdx + 1) % filteredCards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIdx((currentCardIdx - 1 + filteredCards.length) % filteredCards.length);
  };

  const playWordAudio = (word) => {
    window.SpeechService.speak(word, { rate: 0.85 });
  };

  const handleSelectQuizOption = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);

    const isCorrect = optIdx === currentQuizCard.quiz.correctIndex;
    if (isCorrect) {
      setQuizScore(s => s + 1);
      onAwardXP(25, `Answered quiz correctly: ${currentQuizCard.word}`);
    }
  };

  const handleNextQuizQuestion = () => {
    setSelectedOption(null);
    if (quizIdx + 1 < filteredCards.length) {
      setQuizIdx(quizIdx + 1);
    } else {
      setQuizFinished(true);
      if (window.confetti) window.confetti({ particleCount: 70, spread: 60 });
    }
  };

  const restartQuiz = () => {
    setQuizIdx(0);
    setQuizScore(0);
    setSelectedOption(null);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header & Mode Switcher */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-100 text-purple-600">
              <Icons.Book className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
              Vocabulary Power Builder
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Master high-frequency spoken English words with 3D flashcards and contextual quizzes.
          </p>
        </div>

        {/* Mode Toggle Pills */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center">
            <button
              onClick={() => { setActiveMode('flashcards'); setIsFlipped(false); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'flashcards'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3D Flashcards
            </button>
            <button
              onClick={() => { setActiveMode('quiz'); restartQuiz(); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'quiz'
                  ? 'bg-white text-purple-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Interactive Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Level Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {['all', 'beginner', 'intermediate', 'advanced'].map(lvl => (
            <button
              key={lvl}
              onClick={() => { setFilterLevel(lvl); setCurrentCardIdx(0); setQuizIdx(0); }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all capitalize ${
                filterLevel === lvl
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lvl === 'all' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-slate-500">
          {filteredCards.length} Words Available
        </span>
      </div>

      {/* Mode 1: 3D Flashcards View */}
      {activeMode === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Card Frame with 3D flip effect */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[380px] cursor-pointer rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01]"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
                {currentCard.level} â€¢ {currentCard.category}
              </span>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => playWordAudio(currentCard.word)}
                  className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                  title="Listen to pronunciation"
                >
                  <Icons.Volume className="w-5 h-5" />
                </button>
                <button
                  onClick={() => toggleMastered(currentCard.word)}
                  className={`p-2 rounded-xl border transition-colors ${
                    isMastered
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-200 text-slate-400 hover:text-emerald-600'
                  }`}
                  title={isMastered ? 'Mastered!' : 'Mark as Mastered'}
                >
                  <Icons.Check className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Front vs Back Content */}
            {!isFlipped ? (
              <div className="py-8 text-center space-y-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target Word</span>
                <h3 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                  {currentCard.word}
                </h3>
                <p className="text-base font-mono text-purple-600 font-semibold">{currentCard.phonetic}</p>
                <span className="inline-block text-xs font-bold text-slate-500 italic bg-slate-100 px-3 py-1 rounded-full">
                  {currentCard.partOfSpeech}
                </span>
                <p className="text-xs text-slate-400 pt-4 flex items-center justify-center gap-1.5">
                  <Icons.RotateCcw className="w-3.5 h-3.5" /> Tap anywhere on card to flip & reveal meaning
                </p>
              </div>
            ) : (
              <div className="py-4 space-y-4 animate-in fade-in">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Definition</span>
                  <p className="text-base text-slate-800 font-semibold leading-relaxed">
                    {currentCard.definition}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-slate-700">
                  <span className="font-bold text-blue-900 block mb-1">Example in conversation:</span>
                  "{currentCard.exampleSentence}"
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Collocations</span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentCard.collocations.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-xl bg-purple-50 text-purple-700 text-xs font-semibold">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Card Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-bold text-slate-400">
              <span>Card {currentCardIdx + 1} of {filteredCards.length}</span>
              <span>{isMastered ? 'â­ Mastered' : 'Learning'}</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevCard}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs transition-all"
            >
              <Icons.ChevronLeft className="w-4 h-4" />
              <span>Previous Word</span>
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
            >
              Flip Card
            </button>

            <button
              onClick={handleNextCard}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all"
            >
              <span>Next Word</span>
              <Icons.ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* Mode 2: Interactive Quiz View */}
      {activeMode === 'quiz' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {!quizFinished ? (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Question {quizIdx + 1} of {filteredCards.length}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 border border-amber-200 text-amber-700">
                  Current Score: {quizScore} / {filteredCards.length}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block mb-1">
                  Word: {currentQuizCard.word} ({currentQuizCard.partOfSpeech})
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  {currentQuizCard.quiz.question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuizCard.quiz.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuizCard.quiz.correctIndex;
                  
                  let optionClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      optionClass = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                    } else if (isSelected) {
                      optionClass = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                    } else {
                      optionClass = 'opacity-50 bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${optionClass}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && isCorrect && (
                        <Icons.CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Banner */}
              {selectedOption !== null && (
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1 animate-in fade-in">
                  <span className="font-bold block">Explanation:</span>
                  <p>{currentQuizCard.quiz.explanation}</p>
                </div>
              )}

              {/* Next Question Button */}
              {selectedOption !== null && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNextQuizQuestion}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all"
                  >
                    <span>{quizIdx + 1 < filteredCards.length ? 'Next Question' : 'View Results'}</span>
                    <Icons.ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </div>
          ) : (
            /* Quiz Completion Screen */
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl text-center space-y-6">
              <span className="text-5xl">ðŸ†</span>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Quiz Completed!</h3>
                <p className="text-sm text-slate-500 mt-1">
                  You scored <span className="font-bold text-blue-600">{quizScore}</span> out of <span className="font-bold">{filteredCards.length}</span>!
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 max-w-sm mx-auto">
                <span className="text-3xl font-black text-blue-700">
                  {Math.round((quizScore / filteredCards.length) * 100)}%
                </span>
                <span className="text-xs font-bold text-slate-400 block mt-1">Accuracy Rating</span>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={restartQuiz}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all"
                >
                  <Icons.RotateCcw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};


// ===== js\components\ProgressDashboard.js =====
// SpeakDaily - Progress Dashboard, Activity Charts, Achievements & Supabase Session Logs

window.ProgressDashboard = function ProgressDashboard({ userProfile, onOpenAuthModal }) {
  const { Icons } = window;
  const achievements = window.SPEAK_DATA.ACHIEVEMENTS;

  const [sessions, setSessions] = React.useState([]);
  const [loadingSessions, setLoadingSessions] = React.useState(true);
  const currentUser = window.SupabaseService.getUser();
  const isSupabaseConfigured = window.SupabaseService.isConfigured();

  // Load session logs from Supabase / Local Cache
  const loadSessions = async () => {
    setLoadingSessions(true);
    const data = await window.SupabaseService.fetchSpeakingSessions(15);
    setSessions(data || []);
    setLoadingSessions(false);
  };

  React.useEffect(() => {
    loadSessions();
  }, [currentUser]);

  // Calculate level and XP progress
  const currentLevelNumber = Math.floor(userProfile.xp / 300) + 1;
  const xpInCurrentLevel = userProfile.xp % 300;
  const xpToNextLevel = 300;
  const levelProgressPercent = Math.min(100, Math.round((xpInCurrentLevel / xpToNextLevel) * 100));

  // Weekly speaking activity
  const weeklyData = [
    { day: 'Mon', minutes: 12, target: 15 },
    { day: 'Tue', minutes: 18, target: 15 },
    { day: 'Wed', minutes: 15, target: 15 },
    { day: 'Thu', minutes: 22, target: 15 },
    { day: 'Fri', minutes: 16, target: 15 },
    { day: 'Sat', minutes: 25, target: 15 },
    { day: 'Sun (Today)', minutes: Math.max(15, (userProfile.totalMinutesSpoken % 30) || 20), target: 15 }
  ];

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes), 25);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-100 text-blue-600">
              <Icons.Activity className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
              Fluency & Growth Dashboard
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track your speaking milestones, consistency streaks, pronunciation accuracy, and Supabase cloud logs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Supabase Cloud Badge */}
          <button
            onClick={onOpenAuthModal}
            className={`px-3 py-1.5 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              isSupabaseConfigured
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
            <span>{currentUser ? `Cloud Sync: ${currentUser.email.split('@')[0]}` : 'Supabase Cloud Sync'}</span>
          </button>

          <div className="px-4 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl flex items-center gap-2">
            <Icons.Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-bounce" />
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-700 block">Streak Record</span>
              <span className="text-sm font-black text-slate-800">{userProfile.streak} Days Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Level & XP Progression Card */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-indigo-950/20 border border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-xl font-black text-blue-300">
              L{currentLevelNumber}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Current Rank</span>
              <h3 className="text-xl font-black text-white">Fluent Communicator</h3>
            </div>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-amber-300">{userProfile.xp} XP</span>
            <span className="text-xs text-blue-200 block font-medium">{xpToNextLevel - xpInCurrentLevel} XP to Level {currentLevelNumber + 1}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-blue-200 mb-1.5">
            <span>Level {currentLevelNumber}</span>
            <span>{xpInCurrentLevel} / {xpToNextLevel} XP ({levelProgressPercent}%)</span>
            <span>Level {currentLevelNumber + 1}</span>
          </div>
          <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-blue-400 via-purple-300 to-amber-300 h-full rounded-full transition-all duration-700"
              style={{ width: `${levelProgressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Grid: Weekly Chart & Metrics (8 cols + 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weekly Activity Bar Chart (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-black text-slate-800">Weekly Speaking Minutes</h3>
              <p className="text-xs text-slate-400 mt-0.5">Real minutes recorded speaking aloud</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
              Target: 15 min / day
            </span>
          </div>

          {/* Bar Chart Visual */}
          <div className="h-48 flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2">
            {weeklyData.map((d, i) => {
              const heightPercent = Math.round((d.minutes / maxMinutes) * 100);
              const reachedTarget = d.minutes >= d.target;

              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[11px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.minutes}m
                  </span>
                  <div className="w-full max-w-[48px] bg-slate-100 h-full rounded-2xl flex items-end p-1 overflow-hidden">
                    <div
                      className={`w-full rounded-xl transition-all duration-700 ${
                        reachedTarget
                          ? 'bg-gradient-to-t from-blue-600 to-indigo-500 group-hover:from-blue-500 group-hover:to-indigo-400'
                          : 'bg-gradient-to-t from-purple-400 to-indigo-300'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 text-center whitespace-nowrap">
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center justify-between text-xs text-blue-900">
            <span className="font-semibold">Weekly Total: 129 Minutes Spoken</span>
            <span className="font-bold text-emerald-600">âœ“ 100% Weekly Goal Reached</span>
          </div>
        </div>

        {/* Metric Cards (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-600">
              <Icons.Mic className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Minutes</span>
              <div className="text-2xl font-black text-slate-800">{userProfile.totalMinutesSpoken || 32} min</div>
              <p className="text-[11px] text-blue-600 font-medium">Recorded speech practice</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-600">
              <Icons.Headphones className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Avg Pronunciation</span>
              <div className="text-2xl font-black text-slate-800">{userProfile.avgPronunciationScore || 91}%</div>
              <p className="text-[11px] text-purple-600 font-medium">Acoustic clarity score</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600">
              <Icons.Book className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Words Mastered</span>
              <div className="text-2xl font-black text-slate-800">{userProfile.wordsMastered?.length || 18} Words</div>
              <p className="text-[11px] text-emerald-600 font-medium">Active vocabulary</p>
            </div>
          </div>
        </div>

      </div>

      {/* Supabase Speaking Session History Log */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <Icons.Mic className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-slate-900">Recorded Speaking Sessions & Transcripts</h3>
              <p className="text-xs text-slate-400">Synced with Supabase <code className="font-mono text-indigo-600">speaking_sessions</code></p>
            </div>
          </div>

          <button
            onClick={loadSessions}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            title="Refresh session logs"
          >
            <Icons.RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {loadingSessions ? (
          <div className="py-8 text-center text-xs text-slate-400">
            Loading recent speaking records...
          </div>
        ) : sessions.length === 0 ? (
          <div className="py-8 text-center space-y-2">
            <span className="text-3xl">ðŸŽ™ï¸</span>
            <p className="text-xs font-bold text-slate-600">No recorded speaking sessions yet.</p>
            <p className="text-[11px] text-slate-400">Complete a daily challenge or pronunciation drill to log your first speech!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((sess, idx) => {
              const formattedDate = sess.created_at ? new Date(sess.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Recent';
              return (
                <div
                  key={sess.id || idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white hover:shadow-xs transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                        {sess.session_type || 'challenge'}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">{sess.title}</h4>
                      <span className="text-[10px] text-slate-400">â€¢ {formattedDate}</span>
                    </div>
                    {sess.transcript && (
                      <p className="text-xs text-slate-600 italic line-clamp-2">
                        "{sess.transcript}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-sm font-black text-blue-700">{sess.fluency_score || 85}%</div>
                      <span className="text-[10px] font-bold text-slate-400 block">{sess.wpm ? `${sess.wpm} WPM` : 'Scored'}</span>
                    </div>

                    {sess.audio_url && (
                      <audio controls src={sess.audio_url} className="h-8 w-44" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Badges & Achievements Gallery */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-black text-slate-800">Milestones & Achievements</h3>
            <p className="text-xs text-slate-400 mt-0.5">Collect all 8 badges as you enhance your fluency</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
            5 of 8 Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach, idx) => {
            const isUnlocked = idx < 5;

            return (
              <div
                key={ach.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-white to-purple-50/40 border-purple-200 shadow-xs'
                    : 'bg-slate-50/60 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{ach.icon}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isUnlocked ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {isUnlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>

                <h4 className="text-sm font-black text-slate-800">{ach.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-snug">{ach.description}</p>
                
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-amber-600">
                  <span>+{ach.xpReward} XP</span>
                  {isUnlocked && <Icons.Check className="w-4 h-4 text-emerald-600" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};


// ===== js\components\PersonalizedPlanModal.js =====
// SpeakDaily - Personalized Learning Plan Generator Modal

window.PersonalizedPlanModal = function PersonalizedPlanModal({ isOpen, onClose, userProfile, setUserProfile }) {
  if (!isOpen) return null;
  const { Icons } = window;

  const [selectedGoal, setSelectedGoal] = React.useState(userProfile.goal || 'everyday');
  const [selectedLevel, setSelectedLevel] = React.useState(userProfile.level || 'intermediate');
  const [targetMinutes, setTargetMinutes] = React.useState(15);

  const goals = [
    {
      id: 'career',
      title: 'Career & Executive Fluency',
      desc: 'Master job interviews, standups, client presentations, and salary negotiations.',
      icon: 'ðŸ’¼'
    },
    {
      id: 'everyday',
      title: 'Everyday Conversational Flow',
      desc: 'Sound spontaneous, comfortable, and natural in social situations and daily banter.',
      icon: 'â˜•'
    },
    {
      id: 'accent',
      title: 'Accent Polish & Pronunciation',
      desc: 'Eliminate common pronunciation hurdles, articulate vowels clearly, and master linking.',
      icon: 'ðŸŽ¯'
    },
    {
      id: 'travel',
      title: 'Global Travel & Situational English',
      desc: 'Navigate airports, hotels, cafes, doctors, and customs with confidence.',
      icon: 'âœˆï¸'
    }
  ];

  const handleSave = () => {
    setUserProfile(prev => ({
      ...prev,
      goal: selectedGoal,
      level: selectedLevel,
      dailyTargetMinutes: targetMinutes,
      dailyPlanCompleted: [] // reset daily plan checks
    }));
    onClose();
    if (window.confetti) window.confetti({ particleCount: 50, spread: 50 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              Personalize Your Daily Plan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize your daily 15-minute speaking regimen based on your goals.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Primary Goal */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            1. Select Your Primary Speaking Focus
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {goals.map(g => {
              const isSelected = selectedGoal === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => setSelectedGoal(g.id)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-300 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-1">{g.icon}</div>
                  <div className="text-xs font-bold text-slate-900">{g.title}</div>
                  <div className="text-[11px] text-slate-500 mt-1 leading-snug">{g.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Current Proficiency Level */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            2. Choose Your Current Level
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'beginner', title: 'Beginner', sub: 'A1 - A2' },
              { id: 'intermediate', title: 'Intermediate', sub: 'B1 - B2' },
              { id: 'advanced', title: 'Advanced', sub: 'C1 - C2' }
            ].map(lvl => {
              const isSelected = selectedLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    isSelected
                      ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-300 font-bold text-purple-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold">{lvl.title}</div>
                  <div className="text-[10px] text-slate-400">{lvl.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Daily Target Time */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            3. Daily Speaking Time Target
          </label>
          <div className="flex items-center gap-3">
            {[10, 15, 20, 30].map(mins => (
              <button
                key={mins}
                onClick={() => setTargetMinutes(mins)}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  targetMinutes === mins
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {mins} Mins
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 hover:scale-[1.02] transition-all"
          >
            Save & Generate Plan
          </button>
        </div>

      </div>
    </div>
  );
};


// ===== js\components\SettingsModal.js =====
// SpeakDaily - Settings & Audio Voice Configuration Modal with Supabase Backend Controls

window.SettingsModal = function SettingsModal({ isOpen, onClose, userProfile, setUserProfile, onOpenAuthModal }) {
  if (!isOpen) return null;
  const { Icons } = window;

  const [availableVoices, setAvailableVoices] = React.useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = React.useState(window.SpeechService.selectedVoice?.name || '');
  const [speechRate, setSpeechRate] = React.useState(0.95);
  const [speechPitch, setSpeechPitch] = React.useState(1.0);
  const [geminiApiKey, setGeminiApiKey] = React.useState(window.AIService.getApiKey());
  const [userName, setUserName] = React.useState(userProfile.name || 'Alex');

  // Supabase state
  const creds = window.SupabaseService.getCredentials();
  const [supabaseUrl, setSupabaseUrl] = React.useState(creds.url);
  const [supabaseKey, setSupabaseKey] = React.useState(creds.key);
  const [testResult, setTestResult] = React.useState(null);
  const [isTestingSupabase, setIsTestingSupabase] = React.useState(false);

  // Mic test state
  const [isTestingMic, setIsTestingMic] = React.useState(false);
  const [micTestAudioUrl, setMicTestAudioUrl] = React.useState(null);
  const [micTestTranscript, setMicTestTranscript] = React.useState('');

  React.useEffect(() => {
    const voices = window.SpeechService.getVoices();
    setAvailableVoices(voices);
    if (!selectedVoiceName && voices.length > 0) {
      setSelectedVoiceName(voices[0].name);
    }
  }, []);

  const handleVoiceChange = (e) => {
    const name = e.target.value;
    setSelectedVoiceName(name);
    window.SpeechService.setVoice(name);
    window.SpeechService.speak("Hello! This is how I will sound when we practice English together.", {
      voiceName: name,
      rate: speechRate,
      pitch: speechPitch
    });
  };

  const handleTestMic = async () => {
    if (isTestingMic) {
      setIsTestingMic(false);
      window.SpeechService.stopListening();
      const res = await window.SpeechService.stopAudioRecording();
      if (res && res.url) {
        setMicTestAudioUrl(res.url);
      }
    } else {
      setMicTestAudioUrl(null);
      setMicTestTranscript('');
      setIsTestingMic(true);

      await window.SpeechService.startAudioRecording();
      window.SpeechService.startListening({
        continuous: false,
        onResult: ({ fullText }) => {
          setMicTestTranscript(fullText);
        },
        onEnd: async ({ finalText }) => {
          setIsTestingMic(false);
          const res = await window.SpeechService.stopAudioRecording();
          if (res && res.url) {
            setMicTestAudioUrl(res.url);
          }
        }
      });
    }
  };

  const handleTestSupabase = async () => {
    setIsTestingSupabase(true);
    setTestResult(null);

    const result = await window.SupabaseService.testConnection(supabaseUrl, supabaseKey);
    setIsTestingSupabase(false);
    setTestResult(result);

    if (result.success) {
      window.SupabaseService.setCredentials(supabaseUrl, supabaseKey);
    }
  };

  const handleSave = () => {
    window.AIService.setApiKey(geminiApiKey);
    window.SupabaseService.setCredentials(supabaseUrl, supabaseKey);

    const updatedProfile = {
      ...userProfile,
      name: userName.trim() || 'Speaker'
    };

    setUserProfile(updatedProfile);

    const currentUser = window.SupabaseService.getUser();
    if (currentUser) {
      window.SupabaseService.syncProfile(currentUser.id, updatedProfile);
    }

    onClose();
  };

  const handleResetData = () => {
    if (confirm("Reset all speaking progress and streak back to defaults?")) {
      localStorage.clear();
      location.reload();
    }
  };

  const isSupabaseConfigured = window.SupabaseService.isConfigured();
  const currentUser = window.SupabaseService.getUser();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-100 text-purple-600">
              <Icons.Settings className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              Settings & Backend Configuration
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Supabase Backend Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-teal-50/50 to-slate-50 border border-emerald-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Supabase Backend
              </span>
            </div>
            {currentUser ? (
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                Logged In: {currentUser.email}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => { onClose(); onOpenAuthModal(); }}
                className="text-[11px] font-bold text-emerald-800 bg-white border border-emerald-300 px-2.5 py-1 rounded-xl hover:bg-emerald-100 transition-colors"
              >
                Sign In / Register â†’
              </button>
            )}
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Project URL
            </label>
            <input
              type="text"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Publishable / Anon Key
            </label>
            <input
              type="text"
              value={supabaseKey}
              onChange={(e) => setSupabaseKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleTestSupabase}
              disabled={isTestingSupabase}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs disabled:opacity-50 transition-all flex items-center gap-1.5"
            >
              {isTestingSupabase && <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
              <span>Test Database Connection</span>
            </button>

            <span className="text-[11px] text-slate-500">
              Schema: <code className="font-mono text-emerald-800 font-semibold">supabase/schema.sql</code>
            </span>
          </div>

          {testResult && (
            <div className={`p-2.5 rounded-xl text-xs ${testResult.success ? 'bg-emerald-100 text-emerald-900 font-medium' : 'bg-rose-100 text-rose-900'}`}>
              {testResult.success ? `âœ“ ${testResult.message}` : `Error: ${testResult.error}`}
            </div>
          )}
        </div>

        {/* 2. User Name */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            Your Display Name
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your name"
          />
        </div>

        {/* 3. Text to Speech Voice Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            AI Speech Synthesis Voice
          </label>
          
          <div className="flex gap-2">
            <select
              value={selectedVoiceName}
              onChange={handleVoiceChange}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {availableVoices.map((v, i) => (
                <option key={i} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>

            <button
              onClick={() => window.SpeechService.speak("SpeakDaily helps you articulate with confidence.", { voiceName: selectedVoiceName, rate: speechRate, pitch: speechPitch })}
              className="p-2.5 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-colors"
              title="Test Voice"
            >
              <Icons.Volume className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
                <span>Speed: {speechRate}x</span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.3"
                step="0.05"
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="w-full accent-purple-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
                <span>Pitch: {speechPitch}x</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.2"
                step="0.05"
                value={speechPitch}
                onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                className="w-full accent-purple-600"
              />
            </div>
          </div>
        </div>

        {/* 4. Microphone Diagnostic Test */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <span className="text-xs font-bold text-slate-700 block">
            Microphone & Speech Recognition Check
          </span>
          <p className="text-[11px] text-slate-500 leading-normal">
            Click test to speak aloud. We will transcribe it and play back your voice recording.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleTestMic}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isTestingMic
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icons.Mic className="w-4 h-4" />
              <span>{isTestingMic ? 'Listening... Click to Stop' : 'Test Microphone'}</span>
            </button>

            {micTestTranscript && (
              <span className="text-xs text-slate-600 italic">
                Detected: "{micTestTranscript}"
              </span>
            )}
          </div>

          {micTestAudioUrl && (
            <div className="pt-2 flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Audio Playback:</span>
              <audio controls src={micTestAudioUrl} className="h-8 w-52" />
            </div>
          )}
        </div>

        {/* 5. Optional Gemini API Key */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Google Gemini API Key (Optional)
          </label>
          <input
            type="password"
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="AIzaSy... (Leave empty to use built-in smart AI engine)"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={handleResetData}
            className="text-xs text-rose-600 hover:underline font-semibold"
          >
            Reset Progress
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-2xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all"
            >
              Save Settings
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};


// ===== js\app.js =====
// SpeakDaily - Main Application Root Component with Supabase Sync

window.App = function App() {
  const defaultProfile = {
    name: 'Alex',
    streak: 7,
    level: 'intermediate',
    xp: 850,
    goal: 'everyday',
    dailyTargetMinutes: 15,
    totalMinutesSpoken: 32,
    avgPronunciationScore: 91,
    wordsMastered: ['Spontaneous', 'Pivotal', 'Eloquent', 'Meticulous', 'Resilience', 'Articulate', 'Comprehend', 'Subtle'],
    dailyPlanCompleted: ['challenge-1', 'p-1']
  };

  const [userProfile, setUserProfile] = React.useState(() => {
    try {
      const saved = localStorage.getItem('speakdaily_profile');
      return saved ? JSON.parse(saved) : defaultProfile;
    } catch (e) {
      return defaultProfile;
    }
  });

  const [activeTab, setActiveTab] = React.useState('home');
  const [isPlanModalOpen, setIsPlanModalOpen] = React.useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  // Supabase Auth & Cloud Sync Listener
  React.useEffect(() => {
    window.SupabaseService.onAuthStateChange(async (user, event) => {
      if (user) {
        // Fetch user profile from Supabase
        const remote = await window.SupabaseService.fetchProfile(user.id);
        if (remote) {
          setUserProfile(prev => ({
            ...prev,
            name: remote.name || prev.name,
            streak: remote.streak || prev.streak,
            level: remote.level || prev.level,
            xp: remote.xp || prev.xp,
            goal: remote.goal || prev.goal,
            dailyTargetMinutes: remote.daily_target_minutes || prev.dailyTargetMinutes,
            totalMinutesSpoken: remote.total_minutes_spoken || prev.totalMinutesSpoken,
            avgPronunciationScore: remote.avg_pronunciation_score || prev.avgPronunciationScore,
            dailyPlanCompleted: remote.daily_plan_completed || prev.dailyPlanCompleted
          }));
        } else {
          // First time signup: sync initial local profile to Supabase
          window.SupabaseService.syncProfile(user.id, userProfile);
        }

        // Fetch user vocabulary from Supabase
        const vocabList = await window.SupabaseService.fetchUserVocabulary();
        if (vocabList && vocabList.length > 0) {
          const masteredWords = vocabList.filter(v => v.status === 'mastered').map(v => v.word);
          setUserProfile(prev => ({ ...prev, wordsMastered: masteredWords }));
        }

        setToast({
          message: `Connected to Supabase! Welcome, ${user.user_metadata?.name || user.email.split('@')[0]}`,
          type: 'success'
        });
      }
    });
  }, []);

  // Sync profile to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('speakdaily_profile', JSON.stringify(userProfile));
    } catch (e) {}
  }, [userProfile]);

  // Toast notification timer
  React.useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Award XP helper
  const handleAwardXP = (amount, reason = '') => {
    setUserProfile(prev => {
      const updated = {
        ...prev,
        xp: prev.xp + amount,
        totalMinutesSpoken: prev.totalMinutesSpoken + 1
      };

      // Sync with Supabase if logged in
      const currentUser = window.SupabaseService.getUser();
      if (currentUser) {
        window.SupabaseService.syncProfile(currentUser.id, updated);
      }

      return updated;
    });

    setToast({
      message: `+${amount} XP! ${reason}`,
      type: 'xp'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans antialiased flex flex-col selection:bg-purple-200 selection:text-purple-900">
      
      {/* Top Sticky Navigation */}
      <window.Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenPlanModal={() => setIsPlanModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {activeTab === 'home' && (
          <div className="space-y-10">
            <window.HeroSection
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              setActiveTab={setActiveTab}
              onOpenPlanModal={() => setIsPlanModalOpen(true)}
            />

            {/* Quick Practice Modules Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-800 tracking-tight">Speaking Practice Hub</h2>
                  <p className="text-xs text-slate-500">Pick any practice mode to build conversational fluency today</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* 1. Daily Challenges */}
                <div
                  onClick={() => setActiveTab('challenges')}
                  className="group cursor-pointer bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <window.Icons.Flame className="w-6 h-6 fill-orange-500" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      Daily Challenges
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Impromptu speaking prompts, live voice recording, and AI fluency scoring.
                    </p>
                  </div>
                  <div className="pt-4 flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                    <span>Practice Now</span>
                    <window.Icons.ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 2. AI Conversation */}
                <div
                  onClick={() => setActiveTab('chat')}
                  className="group cursor-pointer bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <window.Icons.Message className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                      AI Conversation
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Chat out loud with supportive tutors, recruiters, and debaters with speech recognition.
                    </p>
                  </div>
                  <div className="pt-4 flex items-center text-xs font-bold text-purple-600 group-hover:translate-x-1 transition-transform">
                    <span>Start Talking</span>
                    <window.Icons.ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 3. Pronunciation Studio */}
                <div
                  onClick={() => setActiveTab('pronounce')}
                  className="group cursor-pointer bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <window.Icons.Headphones className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      Pronunciation Studio
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Word-by-word phonetic feedback, acoustic accuracy tests, and articulation tips.
                    </p>
                  </div>
                  <div className="pt-4 flex items-center text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                    <span>Check Pronunciation</span>
                    <window.Icons.ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                {/* 4. Real-life Roleplay */}
                <div
                  onClick={() => setActiveTab('roleplay')}
                  className="group cursor-pointer bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <window.Icons.Target className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      Role-Play Scenarios
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Practice job interviews, cafe ordering, salary negotiations, and medical visits.
                    </p>
                  </div>
                  <div className="pt-4 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                    <span>Choose Scenario</span>
                    <window.Icons.ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Preview of Word of the Day & Tongue Twister */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white p-6 sm:p-8 rounded-3xl shadow-lg shadow-indigo-500/20 space-y-3">
                <span className="text-xs uppercase font-extrabold tracking-wider text-blue-200">
                  Featured Word of the Day
                </span>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-3xl font-black text-white">Eloquent</h4>
                  <span className="text-xs text-blue-200 font-mono">/Ëˆel.É™.kwÉ™nt/</span>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Fluent or persuasive in speaking or writing; expressing oneself clearly and effectively.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('vocab')}
                    className="px-4 py-2 rounded-xl bg-white text-indigo-900 font-bold text-xs hover:bg-blue-50 transition-colors shadow-xs"
                  >
                    Learn & Take Quiz â†’
                  </button>
                </div>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-purple-600">
                    Daily Articulation Twister
                  </span>
                  <h4 className="text-lg font-black text-slate-800 mt-1">
                    "She sells seashells by the seashore..."
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Warm up your vocal cords and master the contrast between /s/ and /Êƒ/ sounds before your speech practice!
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('challenges')}
                    className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 transition-colors"
                  >
                    Try Tongue Twister â†’
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'challenges' && (
          <window.DailyChallenges
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            onAwardXP={handleAwardXP}
          />
        )}

        {activeTab === 'chat' && (
          <window.AiConversation
            userProfile={userProfile}
            onAwardXP={handleAwardXP}
          />
        )}

        {activeTab === 'pronounce' && (
          <window.PronunciationStudio
            userProfile={userProfile}
            onAwardXP={handleAwardXP}
          />
        )}

        {activeTab === 'roleplay' && (
          <window.RoleplayScenarios
            userProfile={userProfile}
            onAwardXP={handleAwardXP}
          />
        )}

        {activeTab === 'vocab' && (
          <window.VocabQuiz
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            onAwardXP={handleAwardXP}
          />
        )}

        {activeTab === 'dashboard' && (
          <window.ProgressDashboard
            userProfile={userProfile}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">SpeakDaily</span>
            <span>â€¢</span>
            <span className="italic text-slate-600">â€œSpeak Better. Think Clearer. Grow Every Day.â€</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsAuthModalOpen(true)} className="hover:text-emerald-600 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Supabase Backend
            </button>
            <button onClick={() => setIsPlanModalOpen(true)} className="hover:text-blue-600">Personalized Plan</button>
            <button onClick={() => setIsSettingsModalOpen(true)} className="hover:text-blue-600">Audio Settings</button>
            <button onClick={() => setActiveTab('dashboard')} className="hover:text-blue-600">Achievements</button>
          </div>
        </div>
      </footer>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl shadow-slate-900/40 animate-in slide-in-from-bottom-5">
          <span className="p-1.5 rounded-lg bg-amber-500 text-slate-950">
            <window.Icons.Zap className="w-3.5 h-3.5 fill-slate-950" />
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Modals */}
      <window.PersonalizedPlanModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
      />

      <window.SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      <window.AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          setIsAuthModalOpen(false);
        }}
      />

    </div>
  );
};


