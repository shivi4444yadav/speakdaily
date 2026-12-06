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
                  <span className="text-xs text-blue-200 font-mono">/ˈel.ə.kwənt/</span>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Fluent or persuasive in speaking or writing; expressing oneself clearly and effectively.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('vocab')}
                    className="px-4 py-2 rounded-xl bg-white text-indigo-900 font-bold text-xs hover:bg-blue-50 transition-colors shadow-xs"
                  >
                    Learn & Take Quiz →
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
                    Warm up your vocal cords and master the contrast between /s/ and /ʃ/ sounds before your speech practice!
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('challenges')}
                    className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 transition-colors"
                  >
                    Try Tongue Twister →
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
            <span>•</span>
            <span className="italic text-slate-600">“Speak Better. Think Clearer. Grow Every Day.”</span>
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
