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
                {currentCard.level} • {currentCard.category}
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
              <span>{isMastered ? '⭐ Mastered' : 'Learning'}</span>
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
              <span className="text-5xl">🏆</span>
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
