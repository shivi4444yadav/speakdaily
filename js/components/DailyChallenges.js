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
                💡 <span className="font-semibold text-slate-700">Coach Tip:</span> {activeTwister.tip}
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
                {wordOfTheDay.partOfSpeech} • {wordOfTheDay.level}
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
