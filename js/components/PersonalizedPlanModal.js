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
      icon: '💼'
    },
    {
      id: 'everyday',
      title: 'Everyday Conversational Flow',
      desc: 'Sound spontaneous, comfortable, and natural in social situations and daily banter.',
      icon: '☕'
    },
    {
      id: 'accent',
      title: 'Accent Polish & Pronunciation',
      desc: 'Eliminate common pronunciation hurdles, articulate vowels clearly, and master linking.',
      icon: '🎯'
    },
    {
      id: 'travel',
      title: 'Global Travel & Situational English',
      desc: 'Navigate airports, hotels, cafes, doctors, and customs with confidence.',
      icon: '✈️'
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
