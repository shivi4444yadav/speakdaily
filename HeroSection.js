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
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">🔥 Top 10% speaking consistency</p>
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
