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
        "Pretty relaxing weekend—caught up on reading and movies."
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
                  • Pro tip: try saying <span className="font-bold underline">{latestFeedback.vocabUpgrades[0].alternative}</span>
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
