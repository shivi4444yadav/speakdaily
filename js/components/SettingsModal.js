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
                Sign In / Register →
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
              {testResult.success ? `✓ ${testResult.message}` : `Error: ${testResult.error}`}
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
