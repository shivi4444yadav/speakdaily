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
              <span>⚡ Supabase: {isSupabaseConfigured ? 'Connected' : 'Configure'}</span>
            </button>
            <span className="font-bold text-slate-500">XP: {userProfile.xp}</span>
          </div>
        </div>
      )}
    </header>
  );
};
