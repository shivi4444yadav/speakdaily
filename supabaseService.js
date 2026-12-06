// SpeakDaily - Supabase Backend Integration Service

(function () {
  const DEFAULT_SUPABASE_URL = 'https://oltrjryytvfoodzfqutn.supabase.co';
  const DEFAULT_SUPABASE_KEY = 'sb_publishable_ZE3jtG7TpibLn1-5WusAeQ_AeE8fon2';

  class SupabaseService {
    constructor() {
      this.client = null;
      this.currentUser = null;
      this.currentSession = null;
      this.status = 'unconfigured'; // 'connected' | 'unconfigured' | 'error' | 'guest'
      this.authListeners = [];

      this.init();
    }

    // Initialize Supabase Client
    init() {
      const url = localStorage.getItem('speakdaily_supabase_url') || DEFAULT_SUPABASE_URL;
      const key = localStorage.getItem('speakdaily_supabase_key') || DEFAULT_SUPABASE_KEY;

      if (url && key && window.supabase && window.supabase.createClient) {
        try {
          this.client = window.supabase.createClient(url.trim(), key.trim(), {
            auth: {
              persistSession: true,
              autoRefreshToken: true
            }
          });
          this.status = 'connected';
          this.checkSession();
        } catch (err) {
          console.warn('Supabase client initialization warning:', err);
          this.status = 'error';
        }
      } else {
        this.status = 'guest';
      }
    }

    isConfigured() {
      return !!(this.client && (this.status === 'connected' || this.status === 'ready'));
    }

    getStatus() {
      return this.status;
    }

    getCredentials() {
      return {
        url: localStorage.getItem('speakdaily_supabase_url') || DEFAULT_SUPABASE_URL,
        key: localStorage.getItem('speakdaily_supabase_key') || DEFAULT_SUPABASE_KEY
      };
    }

    setCredentials(url, key) {
      if (url && key) {
        localStorage.setItem('speakdaily_supabase_url', url.trim());
        localStorage.setItem('speakdaily_supabase_key', key.trim());
        this.init();
        return true;
      } else {
        localStorage.removeItem('speakdaily_supabase_url');
        localStorage.removeItem('speakdaily_supabase_key');
        this.init();
        return false;
      }
    }

    async testConnection(url, key) {
      if (!window.supabase || !window.supabase.createClient) {
        return { success: false, error: 'Supabase JS library not loaded. Please check internet connection.' };
      }
      try {
        const testClient = window.supabase.createClient((url || DEFAULT_SUPABASE_URL).trim(), (key || DEFAULT_SUPABASE_KEY).trim());
        const { data, error } = await testClient.from('profiles').select('id').limit(1);
        if (error) {
          // If table doesn't exist yet, it's still a valid connection to project
          if (error.message && error.message.includes('relation "public.profiles" does not exist')) {
            return {
              success: true,
              schemaNeeded: true,
              message: 'Connected to Supabase! Run supabase/schema.sql in your Supabase SQL Editor to finish setting up tables.'
            };
          }
          if (error.code === 'PGRST116') {
            return { success: true, message: 'Connected to Supabase database!' };
          }
          return { success: false, error: error.message };
        }
        return { success: true, message: 'Successfully connected to Supabase backend!' };
      } catch (err) {
        return { success: false, error: err.message || 'Connection failed' };
      }
    }

    async checkSession() {
      if (!this.client) return null;
      try {
        const { data, error } = await this.client.auth.getSession();
        if (data && data.session) {
          this.currentSession = data.session;
          this.currentUser = data.session.user;
          this.notifyAuthListeners();
          return this.currentUser;
        }
      } catch (e) {
        console.warn('Session check warning:', e);
      }
      return null;
    }

    onAuthStateChange(callback) {
      this.authListeners.push(callback);
      if (this.client) {
        this.client.auth.onAuthStateChange((event, session) => {
          this.currentSession = session;
          this.currentUser = session?.user || null;
          callback(this.currentUser, event);
        });
      }
    }

    notifyAuthListeners() {
      this.authListeners.forEach(cb => cb(this.currentUser, 'INITIAL_SESSION'));
    }

    getUser() {
      return this.currentUser;
    }

    // ---------------- AUTHENTICATION ----------------
    async signUp(email, password, name) {
      if (!this.client) {
        this.init();
      }
      if (!this.client) {
        return { error: { message: 'Supabase client is not ready. Check internet connection.' } };
      }

      try {
        const { data, error } = await this.client.auth.signUp({
          email: email.trim(),
          password: password,
          options: {
            data: {
              name: name || 'Speaker',
              avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name || email)}`
            }
          }
        });

        if (error) throw error;
        this.currentUser = data.user;
        this.currentSession = data.session;
        return { data };
      } catch (err) {
        return { error: err };
      }
    }

    async signIn(email, password) {
      if (!this.client) {
        this.init();
      }
      if (!this.client) {
        return { error: { message: 'Supabase client is not ready. Check internet connection.' } };
      }

      try {
        const { data, error } = await this.client.auth.signInWithPassword({
          email: email.trim(),
          password: password
        });

        if (error) throw error;
        this.currentUser = data.user;
        this.currentSession = data.session;
        return { data };
      } catch (err) {
        return { error: err };
      }
    }

    async signOut() {
      if (this.client) {
        try {
          await this.client.auth.signOut();
        } catch (e) {}
      }
      this.currentUser = null;
      this.currentSession = null;
      this.notifyAuthListeners();
    }

    // ---------------- USER PROFILES ----------------
    async fetchProfile(userId) {
      if (!this.client || !userId) return null;
      try {
        const { data, error } = await this.client
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();

        if (error) {
          console.warn('Profile fetch warning:', error);
          return null;
        }
        return data;
      } catch (err) {
        console.warn('Profile fetch error:', err);
        return null;
      }
    }

    async syncProfile(userId, profileUpdates) {
      if (!this.client || !userId) return null;
      try {
        const payload = {
          name: profileUpdates.name,
          streak: profileUpdates.streak,
          level: profileUpdates.level,
          xp: profileUpdates.xp,
          goal: profileUpdates.goal,
          daily_target_minutes: profileUpdates.dailyTargetMinutes,
          total_minutes_spoken: profileUpdates.totalMinutesSpoken,
          avg_pronunciation_score: profileUpdates.avgPronunciationScore,
          daily_plan_completed: profileUpdates.dailyPlanCompleted || [],
          updated_at: new Date().toISOString()
        };

        const { data, error } = await this.client
          .from('profiles')
          .upsert({ id: userId, ...payload })
          .select()
          .single();

        if (error) throw error;
        return data;
      } catch (err) {
        console.warn('Profile sync warning:', err);
        return null;
      }
    }

    // ---------------- SPEAKING SESSIONS ----------------
    async logSpeakingSession(sessionData) {
      // Always store locally first as immediate cache
      try {
        const local = JSON.parse(localStorage.getItem('speakdaily_local_sessions') || '[]');
        local.unshift({
          id: 'session-' + Date.now(),
          created_at: new Date().toISOString(),
          ...sessionData
        });
        localStorage.setItem('speakdaily_local_sessions', JSON.stringify(local.slice(0, 30)));
      } catch (e) {}

      if (!this.client || !this.currentUser) return null;

      try {
        const payload = {
          user_id: this.currentUser.id,
          session_type: sessionData.type || 'challenge',
          title: sessionData.title || 'Speaking Drill',
          prompt: sessionData.prompt || '',
          transcript: sessionData.transcript || '',
          fluency_score: sessionData.score || 80,
          wpm: sessionData.wpm || 0,
          duration_seconds: sessionData.duration || 0,
          grammar_notes: sessionData.grammarNotes || [],
          vocab_upgrades: sessionData.vocabUpgrades || [],
          target_vocab_used: sessionData.targetVocabUsed || [],
          audio_url: sessionData.audioUrl || null
        };

        const { data, error } = await this.client
          .from('speaking_sessions')
          .insert([payload])
          .select()
          .single();

        if (error) throw error;
        return data;
      } catch (err) {
        console.warn('Failed to log speaking session to Supabase:', err);
        return null;
      }
    }

    async fetchSpeakingSessions(limit = 15) {
      if (!this.client || !this.currentUser) {
        try {
          return JSON.parse(localStorage.getItem('speakdaily_local_sessions') || '[]');
        } catch (e) {
          return [];
        }
      }

      try {
        const { data, error } = await this.client
          .from('speaking_sessions')
          .select('*')
          .eq('user_id', this.currentUser.id)
          .order('created_at', { ascending: false })
          .limit(limit);

        if (error) throw error;
        return (data && data.length > 0) ? data : JSON.parse(localStorage.getItem('speakdaily_local_sessions') || '[]');
      } catch (err) {
        console.warn('Failed to fetch speaking sessions from Supabase:', err);
        try {
          return JSON.parse(localStorage.getItem('speakdaily_local_sessions') || '[]');
        } catch (e) {
          return [];
        }
      }
    }

    // ---------------- VOCABULARY & FLASHCARDS ----------------
    async saveVocabularyStatus(word, status = 'mastered') {
      if (!this.client || !this.currentUser) return null;
      try {
        const { data, error } = await this.client
          .from('user_vocabulary')
          .upsert({
            user_id: this.currentUser.id,
            word: word,
            status: status,
            last_reviewed_at: new Date().toISOString()
          }, { onConflict: 'user_id,word' })
          .select();

        if (error) throw error;
        return data;
      } catch (err) {
        console.warn('Vocabulary sync to Supabase warning:', err);
        return null;
      }
    }

    async fetchUserVocabulary() {
      if (!this.client || !this.currentUser) return [];
      try {
        const { data, error } = await this.client
          .from('user_vocabulary')
          .select('*')
          .eq('user_id', this.currentUser.id);

        if (error) throw error;
        return data || [];
      } catch (err) {
        return [];
      }
    }

    // ---------------- ACHIEVEMENTS ----------------
    async unlockAchievement(badgeId) {
      if (!this.client || !this.currentUser) return null;
      try {
        const { data, error } = await this.client
          .from('user_achievements')
          .upsert({
            user_id: this.currentUser.id,
            badge_id: badgeId,
            unlocked_at: new Date().toISOString()
          }, { onConflict: 'user_id,badge_id' })
          .select();

        if (error) throw error;
        return data;
      } catch (err) {
        return null;
      }
    }

    async fetchUserAchievements() {
      if (!this.client || !this.currentUser) return [];
      try {
        const { data, error } = await this.client
          .from('user_achievements')
          .select('badge_id')
          .eq('user_id', this.currentUser.id);

        if (error) throw error;
        return (data || []).map(d => d.badge_id);
      } catch (err) {
        return [];
      }
    }

    // ---------------- ROLEPLAY COMPLETION ----------------
    async recordRoleplayCompletion(scenarioId, scenarioTitle, objectivesDone, totalObjectives = 3) {
      if (!this.client || !this.currentUser) return null;
      try {
        const { data, error } = await this.client
          .from('user_roleplays')
          .insert([{
            user_id: this.currentUser.id,
            scenario_id: scenarioId,
            scenario_title: scenarioTitle,
            objectives_completed: objectivesDone,
            total_objectives: totalObjectives
          }])
          .select();

        if (error) throw error;
        return data;
      } catch (err) {
        return null;
      }
    }
  }

  window.SupabaseService = new SupabaseService();
})();
