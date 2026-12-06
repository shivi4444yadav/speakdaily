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
                <span className="text-2xl">🎉</span>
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
