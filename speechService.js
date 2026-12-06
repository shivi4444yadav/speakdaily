// SpeakDaily - Speech Recognition, Voice Synthesis & Audio Recording Engine

(function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const SpeechSynthesis = window.speechSynthesis || null;

  class SpeechService {
    constructor() {
      this.recognition = null;
      this.isRecognizing = false;
      this.isRecordingAudio = false;
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.audioBlob = null;
      this.audioUrl = null;
      this.audioContext = null;
      this.analyser = null;
      this.mediaStream = null;
      this.visualizerAnimationId = null;
      this.availableVoices = [];
      this.selectedVoice = null;
      this.supported = !!SpeechRecognition;
      this.synthesisSupported = !!SpeechSynthesis;

      this.initVoices();
    }

    initVoices() {
      if (!this.synthesisSupported) return;
      const load = () => {
        const voices = SpeechSynthesis.getVoices();
        // Filter English voices first, then others
        this.availableVoices = voices.filter(v => v.lang.startsWith('en'));
        if (this.availableVoices.length === 0) {
          this.availableVoices = voices;
        }
        // Prefer US or UK female/natural voice by default
        const preferred = this.availableVoices.find(v => 
          v.name.includes('Google') || 
          v.name.includes('Natural') || 
          v.name.includes('Samantha') || 
          v.name.includes('Jenny') ||
          v.name.includes('en-US')
        ) || this.availableVoices[0];
        this.selectedVoice = preferred || null;
      };

      load();
      if (SpeechSynthesis.onvoiceschanged !== undefined) {
        SpeechSynthesis.onvoiceschanged = load;
      }
    }

    getVoices() {
      return this.availableVoices;
    }

    setVoice(voiceName) {
      const found = this.availableVoices.find(v => v.name === voiceName);
      if (found) {
        this.selectedVoice = found;
      }
    }

    // Text to Speech
    speak(text, options = {}) {
      if (!this.synthesisSupported) {
        console.warn('Speech synthesis not supported in this browser.');
        if (options.onEnd) options.onEnd();
        return;
      }

      this.stopSpeaking();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 0.95;
      utterance.pitch = options.pitch || 1.0;
      utterance.lang = options.lang || 'en-US';

      if (options.voiceName) {
        const matchedVoice = this.availableVoices.find(v => v.name === options.voiceName);
        if (matchedVoice) utterance.voice = matchedVoice;
      } else if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }

      utterance.onstart = () => {
        if (options.onStart) options.onStart();
      };

      utterance.onend = () => {
        if (options.onEnd) options.onEnd();
      };

      utterance.onerror = (e) => {
        console.error('Speech synthesis error:', e);
        if (options.onError) options.onError(e);
        if (options.onEnd) options.onEnd();
      };

      SpeechSynthesis.speak(utterance);
    }

    stopSpeaking() {
      if (this.synthesisSupported && SpeechSynthesis.speaking) {
        SpeechSynthesis.cancel();
      }
    }

    // Speech Recognition
    startListening({ onResult, onError, onEnd, lang = 'en-US', continuous = true } = {}) {
      if (!this.supported) {
        if (onError) onError({ error: 'not-supported', message: 'Speech recognition is not natively supported in this browser. Please use Chrome, Edge, or manual text mode.' });
        return false;
      }

      try {
        if (this.recognition) {
          this.recognition.abort();
        }

        const recognition = new SpeechRecognition();
        recognition.lang = lang;
        recognition.continuous = continuous;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        let finalTranscript = '';

        recognition.onstart = () => {
          this.isRecognizing = true;
        };

        recognition.onresult = (event) => {
          let interimTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript + ' ';
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }

          if (onResult) {
            onResult({
              finalText: finalTranscript.trim(),
              interimText: interimTranscript.trim(),
              fullText: (finalTranscript + interimTranscript).trim()
            });
          }
        };

        recognition.onerror = (event) => {
          console.warn('SpeechRecognition error:', event.error);
          this.isRecognizing = false;
          if (onError) onError(event);
        };

        recognition.onend = () => {
          this.isRecognizing = false;
          if (onEnd) onEnd({ finalText: finalTranscript.trim() });
        };

        this.recognition = recognition;
        recognition.start();
        return true;
      } catch (err) {
        console.error('Failed to start recognition:', err);
        this.isRecognizing = false;
        if (onError) onError(err);
        return false;
      }
    }

    stopListening() {
      if (this.recognition && this.isRecognizing) {
        try {
          this.recognition.stop();
        } catch (e) {
          this.recognition.abort();
        }
        this.isRecognizing = false;
      }
    }

    // MediaRecorder & Web Audio API for Live Waveform Visualizer
    async startAudioRecording(canvasElement = null) {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Microphone audio recording not supported.');
        }

        this.audioChunks = [];
        this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });

        // Setup MediaRecorder
        this.mediaRecorder = new MediaRecorder(this.mediaStream);
        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            this.audioChunks.push(event.data);
          }
        };

        this.mediaRecorder.onstop = () => {
          this.audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });
          if (this.audioUrl) {
            URL.revokeObjectURL(this.audioUrl);
          }
          this.audioUrl = URL.createObjectURL(this.audioBlob);
        };

        this.mediaRecorder.start(100);
        this.isRecordingAudio = true;

        // Visualizer Setup
        if (canvasElement) {
          this.setupVisualizer(canvasElement);
        }

        return true;
      } catch (err) {
        console.warn('Audio recording access error:', err);
        return false;
      }
    }

    setupVisualizer(canvas) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx || !this.mediaStream) return;

        this.audioContext = new AudioCtx();
        const source = this.audioContext.createMediaStreamSource(this.mediaStream);
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 64;
        source.connect(this.analyser);

        const ctx = canvas.getContext('2d');
        const bufferLength = this.analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
          if (!this.isRecordingAudio) return;
          this.visualizerAnimationId = requestAnimationFrame(draw);

          this.analyser.getByteFrequencyData(dataArray);

          const width = canvas.width;
          const height = canvas.height;
          ctx.clearRect(0, 0, width, height);

          const barWidth = (width / bufferLength) * 1.5;
          let barHeight;
          let x = 0;

          for (let i = 0; i < bufferLength; i++) {
            barHeight = (dataArray[i] / 255) * height * 0.9 + 4;

            // Vibrant blue to purple gradient
            const gradient = ctx.createLinearGradient(0, height, 0, 0);
            gradient.addColorStop(0, '#3b82f6'); // blue
            gradient.addColorStop(1, '#8b5cf6'); // purple

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(x, (height - barHeight) / 2, barWidth - 3, barHeight, 4);
            ctx.fill();

            x += barWidth;
          }
        };

        draw();
      } catch (err) {
        console.warn('Visualizer setup error:', err);
      }
    }

    stopAudioRecording() {
      return new Promise((resolve) => {
        if (this.visualizerAnimationId) {
          cancelAnimationFrame(this.visualizerAnimationId);
          this.visualizerAnimationId = null;
        }

        if (this.audioContext && this.audioContext.state !== 'closed') {
          try {
            this.audioContext.close();
          } catch (e) {}
        }

        if (this.mediaRecorder && this.isRecordingAudio) {
          this.mediaRecorder.onstop = () => {
            this.audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });
            if (this.audioUrl) {
              URL.revokeObjectURL(this.audioUrl);
            }
            this.audioUrl = URL.createObjectURL(this.audioBlob);
            this.isRecordingAudio = false;

            // Stop all tracks
            if (this.mediaStream) {
              this.mediaStream.getTracks().forEach(track => track.stop());
              this.mediaStream = null;
            }

            resolve({
              blob: this.audioBlob,
              url: this.audioUrl,
              size: this.audioBlob.size
            });
          };

          this.mediaRecorder.stop();
        } else {
          this.isRecordingAudio = false;
          if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
            this.mediaStream = null;
          }
          resolve(null);
        }
      });
    }

    // Pronunciation Assessment Algorithms
    evaluatePronunciation(targetText, spokenText, durationSeconds = 5) {
      if (!spokenText || spokenText.trim().length === 0) {
        return {
          score: 0,
          wpm: 0,
          clarityGrade: 'Need Input',
          matchedWords: [],
          feedback: 'No voice was detected. Please make sure your microphone is enabled and speak clearly.'
        };
      }

      const clean = (str) => str.toLowerCase().replace(/[^\w\s]/g, '').trim().split(/\s+/);
      const targetWords = clean(targetText);
      const spokenWords = clean(spokenText);

      let totalScore = 0;
      const matchedWords = targetWords.map((tWord) => {
        // Find best match in spoken words
        let bestDistance = 99;
        let bestSpoken = '';

        spokenWords.forEach((sWord) => {
          const dist = this.levenshtein(tWord, sWord);
          if (dist < bestDistance) {
            bestDistance = dist;
            bestSpoken = sWord;
          }
        });

        const maxLen = Math.max(tWord.length, bestSpoken.length || 1);
        const similarity = Math.max(0, 1 - bestDistance / maxLen);

        let status = 'missing';
        if (similarity >= 0.85) {
          status = 'perfect';
          totalScore += 1;
        } else if (similarity >= 0.5) {
          status = 'partial';
          totalScore += 0.6;
        } else {
          status = 'missing';
        }

        return {
          target: tWord,
          spoken: bestSpoken,
          status: status,
          similarity: Math.round(similarity * 100)
        };
      });

      const accuracy = Math.min(100, Math.round((totalScore / targetWords.length) * 100));
      const wpm = Math.round((spokenWords.length / Math.max(durationSeconds, 2)) * 60);

      let clarityGrade = 'Excellent';
      let feedback = 'Outstanding articulation and clear cadence! Keep up the great work.';

      if (accuracy < 60) {
        clarityGrade = 'Needs Practice';
        feedback = 'Some words were unclear or omitted. Try speaking at a slightly slower pace and enunciate each consonant.';
      } else if (accuracy < 82) {
        clarityGrade = 'Good Flow';
        feedback = 'Great effort! Your rhythm is smooth, but a few target phonemes could be sharper.';
      } else if (accuracy < 93) {
        clarityGrade = 'Very Strong';
        feedback = 'Impressive delivery! Your pronunciation was clear, natural, and confident.';
      }

      return {
        score: accuracy,
        wpm: wpm,
        clarityGrade: clarityGrade,
        matchedWords: matchedWords,
        feedback: feedback
      };
    }

    levenshtein(a, b) {
      if (!a) return b ? b.length : 0;
      if (!b) return a.length;
      const matrix = [];
      for (let i = 0; i <= b.length; i++) matrix[i] = [i];
      for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          if (b.charAt(i - 1) === a.charAt(j - 1)) {
            matrix[i][j] = matrix[i - 1][j - 1];
          } else {
            matrix[i][j] = Math.min(
              matrix[i - 1][j - 1] + 1,
              Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
            );
          }
        }
      }
      return matrix[b.length][a.length];
    }
  }

  window.SpeechService = new SpeechService();
})();
