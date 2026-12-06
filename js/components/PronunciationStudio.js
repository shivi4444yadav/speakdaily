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
                <span className="font-bold text-white block mb-0.5">2. The Magic Schwa (/ə/):</span>
                Relax unstressed vowels into the lazy /ə/ sound (e.g. "about" = "uh-bout").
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
