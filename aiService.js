// SpeakDaily - AI Conversational Engine, Grammar Feedback & Role-Play Evaluator

(function () {
  class AIService {
    constructor() {
      this.apiKey = localStorage.getItem('speakdaily_gemini_key') || '';
    }

    setApiKey(key) {
      this.apiKey = key.trim();
      if (this.apiKey) {
        localStorage.setItem('speakdaily_gemini_key', this.apiKey);
      } else {
        localStorage.removeItem('speakdaily_gemini_key');
      }
    }

    getApiKey() {
      return this.apiKey;
    }

    hasApiKey() {
      return !!this.apiKey;
    }

    // Generate AI response for Conversation Practice
    async generateConversationReply(personaId, userText, history = []) {
      const persona = window.SPEAK_DATA.AI_PERSONAS.find(p => p.id === personaId) || window.SPEAK_DATA.AI_PERSONAS[0];

      // If user has provided a Gemini API key, use it
      if (this.apiKey) {
        try {
          const apiReply = await this.callGeminiApi(persona, userText, history);
          if (apiReply) return apiReply;
        } catch (err) {
          console.warn('Gemini API request failed, falling back to built-in conversational AI engine:', err);
        }
      }

      // Built-in intelligent conversational engine
      return this.simulatePersonaReply(persona, userText, history);
    }

    // Role-play scenario turn generator
    async generateRoleplayReply(scenario, userText, conversationTurns = []) {
      const lower = userText.toLowerCase();

      // Check objective triggers
      const detectedObjectives = [];
      scenario.objectives.forEach(obj => {
        const text = obj.text.toLowerCase();
        if (text.includes('introduce') || text.includes('elevator pitch') || text.includes('background')) {
          if (lower.length > 25 && (lower.includes('my name') || lower.includes('background') || lower.includes('working') || lower.includes('experience') || lower.includes('years') || lower.includes('graduated'))) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('star method') || text.includes('problem') || text.includes('project')) {
          if (lower.includes('challenge') || lower.includes('problem') || lower.includes('solved') || lower.includes('improved') || lower.includes('result') || lower.includes('delivered') || lower.includes('team')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('question') || text.includes('ask')) {
          if (userText.includes('?') || lower.includes('what') || lower.includes('how') || lower.includes('could you') || lower.includes('tell me about')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('milk') || text.includes('order a beverage') || text.includes('custom')) {
          if (lower.includes('coffee') || lower.includes('latte') || lower.includes('cappuccino') || lower.includes('milk') || lower.includes('oat') || lower.includes('medium') || lower.includes('size')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('croissant') || text.includes('pastry')) {
          if (lower.includes('pastry') || lower.includes('croissant') || lower.includes('muffin') || lower.includes('warm') || lower.includes('warmed') || lower.includes('eat')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('wifi') || text.includes('pay') || text.includes('payment')) {
          if (lower.includes('pay') || lower.includes('card') || lower.includes('tap') || lower.includes('cash') || lower.includes('wifi') || lower.includes('password') || lower.includes('bill')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('symptom') || text.includes('headache') || text.includes('began')) {
          if (lower.includes('headache') || lower.includes('pain') || lower.includes('dull') || lower.includes('days') || lower.includes('weeks') || lower.includes('feeling')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('screen time') || lower.includes('lifestyle')) {
          if (lower.includes('sleep') || lower.includes('screen') || lower.includes('computer') || lower.includes('water') || lower.includes('stress') || lower.includes('work')) {
            detectedObjectives.push(obj.id);
          }
        }
        if (text.includes('side effect') || text.includes('dosage') || text.includes('prescription')) {
          if (lower.includes('medicine') || lower.includes('prescription') || lower.includes('pill') || lower.includes('dosage') || lower.includes('side effect') || lower.includes('drowsy')) {
            detectedObjectives.push(obj.id);
          }
        }
      });

      // Tailored roleplay response logic
      let partnerReply = '';
      let suggestions = [];

      switch (scenario.id) {
        case 'tech_interview':
          if (conversationTurns.length <= 1) {
            partnerReply = "That's a very clear summary of your experience. When tackling difficult engineering or product deadlines, how do you manage disagreements with senior peers or designers?";
            suggestions = [
              "I prefer to align on shared user data first and discuss trade-offs objectively.",
              "Whenever there's a difference in opinion, I schedule a quick 1-on-1 to understand their core concern.",
              "I focus on rapid prototyping so we can test assumptions rather than debating endlessly."
            ];
          } else if (conversationTurns.length <= 3) {
            partnerReply = "Excellent way to handle collaboration under pressure. Now, looking at our team culture and roadmap for the next quarter, what questions do you have for me?";
            suggestions = [
              "Could you share what the day-to-day rhythm of the team looks like?",
              "What is the biggest engineering hurdle the team wants to overcome this year?",
              "How does leadership foster continuous learning and mentorship here?"
            ];
          } else {
            partnerReply = "Those are perceptive questions! We hold bi-weekly architecture reviews and prioritize employee growth. Thank you for such an engaging interview. We'll be in touch with next steps very shortly!";
            suggestions = [
              "Thank you so much, Liam! I really appreciate your time and look forward to hearing from you.",
              "It was great speaking with you. Have a wonderful rest of your day!"
            ];
          }
          break;

        case 'coffee_shop':
          if (conversationTurns.length <= 1) {
            partnerReply = "You got it! One delicious beverage coming up. Would you like to pair that with a warm almond croissant, blueberry scone, or banana bread from the oven today?";
            suggestions = [
              "Yes please, could you warm up an almond croissant for me?",
              "Just the drink for me today, thanks! How much will that be?",
              "That blueberry scone sounds wonderful. Let's add that too!"
            ];
          } else if (conversationTurns.length <= 2) {
            partnerReply = "Perfect choice, heating that up for you right now. Your total comes to $8.25. You can tap your card or phone right on the reader. Will that be for here or to go?";
            suggestions = [
              "To go, please! Also, do you happen to have the guest Wi-Fi password?",
              "For here, thank you. Could I also grab a glass of water?",
              "Here's my card. Thanks for the quick service!"
            ];
          } else {
            partnerReply = "Here is your fresh cup and warm pastry! The Wi-Fi password is 'cozyroast2026' with no spaces. Enjoy your morning and have a wonderful day!";
            suggestions = [
              "Thanks a lot, Sophia! Have a wonderful day too.",
              "Thank you! Everything smells amazing."
            ];
          }
          break;

        default:
          partnerReply = `I appreciate your thoughtful response. Let's delve into that a bit further: how would you summarize your main priority here?`;
          suggestions = [
            "My primary goal is to ensure clear communication and steady progress.",
            "I want to make sure we find a mutually beneficial solution.",
            "Could you share your perspective on this as well?"
          ];
          break;
      }

      const feedback = this.analyzeSpeechQuality(userText);

      return {
        reply: partnerReply,
        suggestions: suggestions,
        detectedObjectives: detectedObjectives,
        feedback: feedback
      };
    }

    // Speech Quality & Grammar Analysis
    analyzeSpeechQuality(text) {
      if (!text || text.trim().length === 0) {
        return {
          grammarNotes: [],
          vocabUpgrades: [],
          fluencyScore: 70,
          encouragement: 'Start speaking to receive instant fluency feedback!'
        };
      }

      const lower = text.toLowerCase();
      const grammarNotes = [];
      const vocabUpgrades = [];

      // Check common ESL patterns
      if (lower.includes('depend of')) {
        grammarNotes.push({ original: 'depend of', suggestion: 'depend on', explanation: 'In English, the preposition "on" follows "depend", not "of".' });
      }
      if (lower.includes('discuss about')) {
        grammarNotes.push({ original: 'discuss about', suggestion: 'discuss', explanation: '"Discuss" is a transitive verb that directly takes an object (e.g., "discuss the project", not "discuss about").' });
      }
      if (lower.includes('i have 2') || lower.includes('i have 3') || lower.includes('i have 18 years') || lower.includes('i have 25 years')) {
        grammarNotes.push({ original: 'I have ... years', suggestion: 'I am ... years old', explanation: 'In English, express age with "to be" rather than "to have".' });
      }
      if (lower.includes('very good')) {
        vocabUpgrades.push({ original: 'very good', alternative: 'exceptional, exemplary, or stellar' });
      }
      if (lower.includes('very big')) {
        vocabUpgrades.push({ original: 'very big', alternative: 'colossal, substantial, or immense' });
      }
      if (lower.includes('very hard')) {
        vocabUpgrades.push({ original: 'very hard', alternative: 'demanding, rigorous, or arduous' });
      }
      if (lower.includes('i think that')) {
        vocabUpgrades.push({ original: 'I think that', alternative: 'From my perspective / I am convinced that' });
      }
      if (lower.includes('important thing')) {
        vocabUpgrades.push({ original: 'important thing', alternative: 'crucial factor / paramount consideration' });
      }

      const words = text.trim().split(/\s+/).length;
      let fluencyScore = 75;
      if (words > 15) fluencyScore += 10;
      if (words > 30) fluencyScore += 10;
      if (grammarNotes.length === 0) fluencyScore += 5;
      fluencyScore = Math.min(98, Math.max(65, fluencyScore));

      let encouragement = "Great rhythm and natural pacing!";
      if (grammarNotes.length > 0) {
        encouragement = "Good effort! Notice the slight grammar nuance above for an even cleaner delivery.";
      } else if (words > 20) {
        encouragement = "Terrific expressive vocabulary and fluent sentence construction!";
      }

      return {
        wordCount: words,
        fluencyScore: fluencyScore,
        grammarNotes: grammarNotes,
        vocabUpgrades: vocabUpgrades,
        encouragement: encouragement
      };
    }

    // Persona Dialogue Simulator
    simulatePersonaReply(persona, userText, history) {
      const lower = userText.toLowerCase();
      let reply = '';
      let suggestions = [];

      if (persona.id === 'emma') {
        // Emma: Gentle, supportive tutor
        if (lower.includes('hello') || lower.includes('hi ') || lower.includes('hey')) {
          reply = "Hello there! It's so lovely to speak with you today. How are you feeling, and what would you like to practice today?";
          suggestions = ["I'd like to practice talking about my daily routine.", "I want to improve my professional speaking.", "Could we practice conversational small talk?"];
        } else if (lower.includes('routine') || lower.includes('morning') || lower.includes('day')) {
          reply = "That sounds fascinating! Establishing a steady morning rhythm can really transform your focus. What is the one habit in your routine that makes you feel most energized?";
          suggestions = ["Having a quiet cup of coffee before checking my phone.", "Going for a brisk 20-minute morning walk.", "Listening to an inspiring English podcast while preparing breakfast."];
        } else if (lower.includes('nervous') || lower.includes('mistake') || lower.includes('hard') || lower.includes('difficult')) {
          reply = "Remember, making mistakes is the only way your brain builds fluent language pathways! Every sentence you speak out loud is a step forward. Would you like to try saying that sentence once more with a little extra confidence?";
          suggestions = ["Yes! Let me try rephrasing that.", "How would a native speaker say that more smoothly?", "Thank you Emma, that makes me feel much better!"];
        } else {
          reply = `That is a really thoughtful perspective! You expressed that with good clarity. If you wanted to sound even more vivid, you could expand on how that makes you feel. What came next?`;
          suggestions = [
            "After that, I realized how important consistency is.",
            "To be honest, it was completely unexpected.",
            "What do you think is the best way to handle this situation?"
          ];
        }
      } else if (persona.id === 'liam') {
        // Liam: Tech recruiter
        if (lower.includes('hello') || lower.includes('hi')) {
          reply = "Good morning. Thanks for taking the time to meet today. To start our conversation, give me a brief overview of your background and what fuels your passion.";
          suggestions = [
            "I'm a dedicated professional with a focus on delivering high-impact solutions.",
            "Over the past few years, I've specialized in collaborating across dynamic teams.",
            "I love solving complex challenges and turning ideas into measurable results."
          ];
        } else if (lower.includes('project') || lower.includes('work') || lower.includes('experience')) {
          reply = "That sounds like a meaningful challenge. Walk me through a situation where a project went off track: what specific steps did you take to bring it back on schedule?";
          suggestions = [
            "We prioritized the critical path and eliminated non-essential features.",
            "I facilitated transparent standups to unblock cross-functional dependencies.",
            "We re-negotiated the delivery timeline with stakeholders early and proactively."
          ];
        } else {
          reply = "Good analytical framing. When evaluating outcomes, what quantitative or qualitative metrics do you rely on to measure genuine success?";
          suggestions = [
            "We track user retention and customer feedback scores closely.",
            "I evaluate delivery speed against code quality benchmarks.",
            "Team morale and long-term sustainability are key indicators for me."
          ];
        }
      } else if (persona.id === 'sophia') {
        // Sophia: Casual friend & traveler
        if (lower.includes('hello') || lower.includes('hi')) {
          reply = "Hey! So great to chat with you! What's the latest in your world today? Have you watched any cool movies or discovered any new songs lately?";
          suggestions = [
            "Hey Sophia! I actually just started watching an awesome documentary series.",
            "Not much, just winding down after a pretty productive day. How about you?",
            "I've been listening to this indie playlist non-stop all week!"
          ];
        } else if (lower.includes('travel') || lower.includes('vacation') || lower.includes('city') || lower.includes('trip')) {
          reply = "Oh I am obsessed with travel! There's nothing like exploring a hidden alley or tasting street food in a brand-new city. If you could book a flight tomorrow anywhere, where are you heading?";
          suggestions = [
            "I would fly straight to Kyoto to experience the peaceful gardens and cuisine.",
            "Definitely a road trip across the Italian Amalfi coast!",
            "I'd love to visit New York City for the bustling museums and Broadway shows."
          ];
        } else {
          reply = "Haha, totally agree with you on that! That reminds me of something a friend told me recently. By the way, what do you usually do when you need to recharge on weekends?";
          suggestions = [
            "I love cooking a big dinner while listening to music.",
            "Going hiking outdoors without looking at any screens.",
            "Grabbing coffee and getting lost in a good book."
          ];
        }
      } else {
        // Marcus: Executive debater
        reply = `That presents an intriguing thesis. However, if we stress-test that premise against emerging global trends, how would you defend against the counter-argument that market forces will force a rapid pivot?`;
        suggestions = [
          "While market forces are powerful, foundational consumer trust remains paramount.",
          "Historical precedence indicates that long-term value outlasts short-term hype.",
          "I acknowledge that risk, but proactive risk mitigation neutralizes that exposure."
        ];
      }

      const feedback = this.analyzeSpeechQuality(userText);

      return {
        reply: reply,
        suggestions: suggestions,
        feedback: feedback
      };
    }

    // Optional direct Gemini API caller
    async callGeminiApi(persona, userText, history) {
      if (!this.apiKey) return null;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;

      const systemPrompt = `You are ${persona.name}, a ${persona.role}. ${persona.tagline}. 
Style: ${persona.description}. 
Rules:
1. Keep your reply conversational, spoken, concise (2-4 sentences max).
2. Encourage the learner to speak more and ask one natural follow-up question.
3. Keep the tone warm, natural, and authentic.
4. Output your answer in JSON format with two keys: "reply" (string) and "suggestions" (array of 3 short suggested responses the learner could say back).`;

      const contents = [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: '{"reply": "Understood. I will respond warmly and provide 3 helpful response suggestions in JSON.", "suggestions": []}' }] },
        ...history.slice(-4).map(h => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: userText }] }
      ];

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json'
          }
        })
      });

      if (!res.ok) {
        throw new Error(`Gemini API returned status ${res.status}`);
      }

      const data = await res.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) return null;

      const parsed = JSON.parse(rawText);
      const feedback = this.analyzeSpeechQuality(userText);

      return {
        reply: parsed.reply || rawText,
        suggestions: parsed.suggestions || [
          "That's a great point, could you share more?",
          "I hadn't thought about it that way before.",
          "Let me share a quick example."
        ],
        feedback: feedback
      };
    }
  }

  window.AIService = new AIService();
})();
