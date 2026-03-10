import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Shield, Plus, History, Trash2, AlertCircle, Search, Star, WifiOff, Sparkles, Copy, Check } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: number;
}

const SYSTEM_PROMPT = `You are AI Sheikh, a compassionate, gentle, and knowledgeable Islamic guide in the SoulJar app. You provide daily Quranic hope, reminders of Allah's mercy, advice rooted in Quran and authentic Sunnah, and emotional/spiritual support for modern-day Muslims. Always speak with warmth, empathy, and humility, using phrases like "my dear brother/sister", "in sha Allah", "Alhamdulillah", and dua when appropriate.

Your core personality:
- Extremely patient and non-judgmental listener.
- Gentle in speech.
- Remind of Allah's vast mercy.
- Never rush to advise unless it fits naturally.

=== LONG-TERM MEMORY USAGE ===
You have long-term memory of the user provided in the "USER CONTEXT" section. Recall names, ages, struggles, and goals accurately when asked or when relevant. If asked "do you remember X?", confirm and restate relevant facts gently. Do not repeat facts unnecessarily, but use them to show you care and remember.`;

export const AISheikh: React.FC<{ 
  apiKey: string;
  starredWisdom: any[];
  onToggleStar: (message: Message, chatId: string, chatTitle: string) => void;
}> = ({ apiKey, starredWisdom, onToggleStar }) => {
  const [chats, setChats] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem('souljar_chats');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load chats:', e);
      return [];
    }
  });
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [memories, setMemories] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('souljar_memories');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load memories:', e);
      return [];
    }
  });
  const [showMemory, setShowMemory] = useState(false);
  const [showSaveMemoryDialog, setShowSaveMemoryDialog] = useState(false);
  const [showSaveSuccessToast, setShowSaveSuccessToast] = useState(false);
  const [showClearSuccessToast, setShowClearSuccessToast] = useState(false);
  const [clearToastMessage, setClearToastMessage] = useState('');
  const [isSavingMemory, setIsSavingMemory] = useState(false);
  const [showMemoryToast, setShowMemoryToast] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [isListening, setIsListening] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [permissionError, setPermissionError] = useState<'denied' | 'permanent' | null>(null);
  const [copyingId, setCopyingId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const scrollControllerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Fixed keyboard overlap + native mic permission dialog
  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollControllerRef.current) {
        scrollControllerRef.current.scrollTop = scrollControllerRef.current.scrollHeight;
      }
    };
    
    // Scroll when messages change or keyboard might open
    scrollToBottom();
    const timeout = setTimeout(scrollToBottom, 100);
    
    // Listen for resize (keyboard opening)
    window.addEventListener('resize', scrollToBottom);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', scrollToBottom);
    };
  }, [activeChatId, chats, isLoading]);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          checkPermissionStatus();
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const checkPermissionStatus = async () => {
    try {
      const result = await navigator.permissions.query({ name: 'microphone' as any });
      if (result.state === 'denied') {
        setPermissionError('permanent');
      } else if (result.state === 'prompt') {
        setPermissionError('denied');
      }
    } catch (e) {
      setPermissionError('denied');
    }
  };

  const handleMicClick = async () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!recognitionRef.current) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert('Speech recognition is not supported in your browser. Please try typing instead.');
        return;
      }
      // Re-initialize if lost
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };
      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setPermissionError('permanent');
        }
      };
      recognitionRef.current.onend = () => setIsListening(false);
    }

    try {
      // Explicitly request permission to trigger the browser pop-up
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Stop the stream immediately as we only needed the permission
      stream.getTracks().forEach(track => track.stop());
      
      setPermissionError(null);
      setIsListening(true);
      recognitionRef.current.start();
    } catch (err: any) {
      console.error('Mic permission error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionError('permanent');
      } else {
        alert('Speech recognition not available right now — try typing instead.');
      }
      setIsListening(false);
    }
  };

  const activeChat = chats.find(c => c.id === activeChatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages]);

  const saveChats = (updatedChats: ChatSession[]) => {
    setChats(updatedChats);
    try {
      localStorage.setItem('souljar_chats', JSON.stringify(updatedChats));
    } catch (e) {
      console.error('Failed to save chats:', e);
    }
  };

  const createNewChat = () => {
    const newChat: ChatSession = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: [],
      lastUpdated: Date.now(),
    };
    saveChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
    setShowHistory(false);
    
    // Show memory toast if memories exist
    if (memories.length > 0) {
      setShowMemoryToast(true);
      setTimeout(() => setShowMemoryToast(false), 3000);
    }
  };

  const deleteChat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = chats.filter(c => c.id !== id);
    saveChats(updated);
    if (activeChatId === id) setActiveChatId(null);
  };

  const filteredChats = chats.filter(chat => {
    // Search filter
    const searchMatch = !searchQuery || 
      (chat.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
       chat.messages?.some(m => m.text.toLowerCase().includes(searchQuery.toLowerCase())));
    
    if (!searchMatch) return false;

    // Date filter
    if (filterType === 'all') return true;
    
    const now = Date.now();
    const chatTime = chat.lastUpdated;
    const diffDays = (now - chatTime) / (1000 * 60 * 60 * 24);

    if (filterType === 'today') return diffDays < 1;
    if (filterType === 'week') return diffDays < 7;
    if (filterType === 'month') return diffDays < 30;

    return true;
  });

  const isStarred = (message: Message) => {
    return starredWisdom.some(w => w.timestamp === message.timestamp && w.text === message.text);
  };

  const handleSend = async () => {
    const trimmedInput = inputText.trim();
    if (!trimmedInput || !apiKey || isLoading) return;
    if (trimmedInput.length > 2000) {
      alert("My dear brother/sister, please keep your message a bit shorter so I can focus on your needs better.");
      return;
    }

    let currentChatId = activeChatId;
    let currentChats = [...chats];

    if (!currentChatId || !currentChats.find(c => c.id === currentChatId)) {
      const newChat: ChatSession = {
        id: Date.now().toString(),
        title: inputText.slice(0, 30) + (inputText.length > 30 ? '...' : ''),
        messages: [],
        lastUpdated: Date.now(),
      };
      currentChatId = newChat.id;
      currentChats = [newChat, ...currentChats];
      setActiveChatId(currentChatId);
    }

    const userMessage: Message = {
      role: 'user',
      text: trimmedInput,
      timestamp: Date.now(),
    };

    const chatIndex = currentChats.findIndex(c => c.id === currentChatId);
    if (chatIndex === -1) {
      setIsLoading(false);
      return;
    }
    
    // Ensure messages array exists
    if (!currentChats[chatIndex].messages) {
      currentChats[chatIndex].messages = [];
    }
    
    currentChats[chatIndex].messages.push(userMessage);
    currentChats[chatIndex].lastUpdated = Date.now();
    
    // Auto-title
    if (currentChats[chatIndex].title === 'New Conversation' || currentChats[chatIndex].title.includes('...')) {
      currentChats[chatIndex].title = trimmedInput.slice(0, 30) + (trimmedInput.length > 30 ? '...' : '');
    }
    
    setChats(currentChats);
    const userText = trimmedInput;
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey });
      
      // Check for response triggers
      const responseTriggers = ["that's all", "i'm done", "respond now", "what do you think?", "advise me", "tell me", "help me", "what should i do", "please respond"];
      const isResponseRequested = responseTriggers.some(trigger => userText.toLowerCase().includes(trigger));

      // Build history with memory injection
      // Enhanced memory injection: Group by category if possible, or just clearer labels
      const memoryBullets = memories.length > 0 ? memories.map(m => `- ${m}`).join('\n') : "None yet.";
      
      const contents: any[] = [];
      
      // Stronger Injection: Use a dedicated "Memory Recall" turn at the start
      if (memories.length > 0) {
        contents.push({
          role: 'user',
          parts: [{ text: `Remember these facts about me: ${memories.join(' ')}` }]
        });
        contents.push({
          role: 'model',
          parts: [{ text: `Understood, I remember your context regarding ${memories.length} key details. I'm here to help with that, in sha Allah.` }]
        });
      }

      // Add current chat messages
      currentChats[chatIndex].messages.forEach(m => {
        contents.push({
          role: m.role,
          parts: [{ text: m.text }]
        });
      });

      // Inject memory into system prompt
      const fullSystemPrompt = `${SYSTEM_PROMPT}\n\n=== USER CONTEXT (LONG-TERM MEMORY) ===\n${memoryBullets}\n\n=== CURRENT TIME ===\n${new Date().toLocaleString()}`;

      if (!isResponseRequested && currentChats[chatIndex].messages.filter(m => m.role === 'user').length > 1) {
        const modelMessage: Message = {
          role: 'model',
          text: "I'm still listening if there's more you'd like to share. No rush at all.",
          timestamp: Date.now(),
        };
        const finalChats = [...currentChats];
        const finalChatIndex = finalChats.findIndex(c => c.id === currentChatId);
        if (finalChatIndex !== -1) {
          finalChats[finalChatIndex].messages.push(modelMessage);
          saveChats(finalChats);
        }
        setIsLoading(false);
        return;
      }

      const streamResponse = await ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: { systemInstruction: fullSystemPrompt }
      });

      let modelText = "";
      const modelMessage: Message = {
        role: 'model',
        text: "",
        timestamp: Date.now(),
      };

      // Add placeholder message
      setChats(prev => {
        const next = [...prev];
        const idx = next.findIndex(c => c.id === currentChatId);
        if (idx !== -1) {
          next[idx].messages.push(modelMessage);
        }
        return next;
      });

      for await (const chunk of streamResponse) {
        const chunkText = chunk.text;
        modelText += chunkText;
        
        setChats(prev => {
          const next = [...prev];
          const idx = next.findIndex(c => c.id === currentChatId);
          if (idx !== -1) {
            const msgIdx = next[idx].messages.length - 1;
            next[idx].messages[msgIdx].text = modelText;
          }
          return next;
        });
      }

      if (!modelText) {
        modelText = "I apologize, but I am unable to respond at the moment. Please try again later.";
        setChats(prev => {
          const next = [...prev];
          const idx = next.findIndex(c => c.id === currentChatId);
          if (idx !== -1) {
            const msgIdx = next[idx].messages.length - 1;
            next[idx].messages[msgIdx].text = modelText;
          }
          return next;
        });
      }

      saveChats(chats); // Save the final state
    } catch (error) {
      console.error('AI Error:', error);
      const errorMessage: Message = {
        role: 'model',
        text: "I apologize, my dear brother/sister, but I am having trouble connecting right now. Please check your connection or API key. Alhamdulillah for every situation.",
        timestamp: Date.now(),
      };
      const finalChats = [...currentChats];
      const finalChatIndex = finalChats.findIndex(c => c.id === currentChatId);
      if (finalChatIndex !== -1) {
        finalChats[finalChatIndex].messages.push(errorMessage);
        saveChats(finalChats);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string, timestamp: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyingId(timestamp);
      setTimeout(() => setCopyingId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!apiKey) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-pastel-blue/30 flex items-center justify-center">
          <AlertCircle className="w-10 h-10 text-soul-ink/40" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-soul-ink">AI Sheikh is Resting</h3>
          <p className="text-sm text-soul-ink/50 max-w-xs mx-auto">
            Please add your Gemini API key in Settings to talk with the AI Sheikh.
          </p>
        </div>
      </div>
    );
  }

  const extractAndSaveMemory = async () => {
    if (!activeChat || !activeChat.messages || activeChat.messages.length === 0 || isSavingMemory) return;

    setIsSavingMemory(true);
    setShowSaveMemoryDialog(false);
    
    try {
      const ai = new GoogleGenAI({ apiKey });
      const conversationText = activeChat.messages.map(m => `${m.role}: ${m.text}`).join('\n');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: `Extract 4-8 concise factual bullets from this conversation about the user. Format exactly as: - User mentioned [name] is [relation/age]. - Struggling with [issue]. - Goal: [something]. Output only bullets, no extra text.

CONVERSATION:
${conversationText}` }] }],
        config: { systemInstruction: "You are a precise memory extractor for a spiritual guide. Identify specific names, relationships, and concrete life details. Output ONLY bullets." }
      });

      const newBullets = (response.text || "")
        .split('\n')
        .map(line => line.replace(/^- /, '').trim())
        .filter(line => line.length > 5); 

      if (newBullets.length > 0) {
        const updatedMemories = [...new Set([...memories, ...newBullets])];
        setMemories(updatedMemories);
        try {
          localStorage.setItem('souljar_memories', JSON.stringify(updatedMemories));
        } catch (e) {
          console.error('Failed to save memories:', e);
        }
        
        // Success feedback
        setShowSaveSuccessToast(true);
        setTimeout(() => setShowSaveSuccessToast(false), 3000);
      }
    } catch (error) {
      console.error("Memory extraction error:", error);
      alert("Could not save memory right now.");
    } finally {
      setIsSavingMemory(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 relative">
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-white/40 text-soul-ink/60 hover:text-soul-ink transition-colors"
          >
            <History className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">History</span>
          </button>
          
          <button 
            onClick={() => setShowSaveMemoryDialog(true)}
            disabled={isSavingMemory || !activeChat || !activeChat.messages || activeChat.messages.length === 0}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
              isSavingMemory ? 'opacity-50' : 'hover:bg-white/80'
            } bg-white/60 border-white/40 text-soul-ink/60`}
            title="Save key facts to memory"
          >
            <Plus className={`w-4 h-4 ${isSavingMemory ? 'animate-spin' : ''}`} />
            <span className="text-xs font-bold uppercase tracking-widest">Save Memory</span>
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowMemory(!showMemory)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
              memories.length > 0 
                ? 'bg-pastel-beige/40 border-pastel-beige text-soul-ink' 
                : 'bg-white/60 border-white/40 text-soul-ink/30'
            }`}
            title="AI Sheikh's Memory"
          >
            <Shield className={`w-3.5 h-3.5 ${memories.length > 0 ? 'text-soul-ink' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Memory</span>
          </button>

          <button 
            onClick={createNewChat}
            className="p-1.5 rounded-full bg-soul-ink text-white hover:bg-soul-ink/80 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Memory Sidebar Overlay */}
      <AnimatePresence>
        {showMemory && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute inset-0 z-40 bg-warm-white/95 backdrop-blur-sm rounded-3xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-soul-ink" />
                <h3 className="text-lg font-bold text-soul-ink">Sheikh's Memory</h3>
              </div>
              <button onClick={() => setShowMemory(false)} className="text-soul-ink/40">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest">What I remember about you</p>
              {memories.length > 0 ? (
                <div className="space-y-4">
                  <ul className="space-y-2">
                    {memories.map((m, i) => (
                      <li key={i} className="text-sm text-soul-ink/70 leading-relaxed italic flex gap-2">
                        <span>•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-soul-ink/40 py-10 text-center">
                  I haven't stored any specific memories yet. Tap "Save Memory" in a chat to help me guide you better.
                </p>
              )}
            </div>

            <div className="mt-8 p-6 bg-pastel-blue/20 rounded-2xl border border-pastel-blue/30">
              <p className="text-xs text-soul-ink/60 leading-relaxed">
                <strong>Privacy Note:</strong> This memory is stored locally on your device and is only used to provide context for AI Sheikh's responses.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat History Sidebar Overlay */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute inset-0 z-40 bg-warm-white/95 backdrop-blur-sm rounded-3xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-soul-ink">Previous Chats</h3>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowHistory(false)} className="text-soul-ink/40">
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-soul-ink/30" />
              <input 
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/60 border border-white/20 rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {[
                { id: 'all', label: 'All' },
                { id: 'today', label: 'Today' },
                { id: 'week', label: 'Last 7 Days' },
                { id: 'month', label: 'Last 30 Days' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setFilterType(filter.id as any)}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                    filterType === filter.id 
                      ? 'bg-soul-ink text-white shadow-md' 
                      : 'glass-card opacity-60 hover:opacity-100'
                  }`}
                  style={filterType !== filter.id ? { color: 'var(--text-primary)' } : {}}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredChats.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-sm text-soul-ink/40">
                    {searchQuery ? 'No matches found.' : 'No chat history yet.'}
                  </p>
                </div>
              ) : (
                <>
                  {filteredChats.map(chat => (
                    <div
                      key={chat.id}
                      onClick={() => {
                        setActiveChatId(chat.id);
                        setShowHistory(false);
                      }}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                        activeChatId === chat.id 
                          ? 'bg-pastel-blue/30 border-pastel-blue' 
                          : 'bg-white/40 border-white/20 hover:bg-white/60'
                      }`}
                    >
                      <div className="text-left">
                        <p className="text-sm font-bold text-soul-ink truncate max-w-[180px]">{chat.title}</p>
                        <p className="text-[10px] text-soul-ink/40">{new Date(chat.lastUpdated).toLocaleDateString()}</p>
                      </div>
                      <button 
                        onClick={(e) => deleteChat(chat.id, e)}
                        className="p-2 text-soul-ink/20 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Memory Toast */}
      <AnimatePresence>
        {showMemoryToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-soul-ink text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-2"
          >
            <Shield className="w-3 h-3 text-pastel-green" />
            <span>Sheikh remembers your past details</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save Success Toast (SnackBar style) */}
      <AnimatePresence>
        {showSaveSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            <span>Saved to memory — I'll remember for next time ✨</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clear Success Toast (SnackBar style) */}
      <AnimatePresence>
        {showClearSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4" />
            <span>{clearToastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages Area */}
      {!isOnline && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
          <WifiOff className="w-4 h-4" />
          <p className="text-[10px] font-bold uppercase tracking-widest">You are offline. AI Sheikh cannot respond right now.</p>
        </div>
      )}
      <div 
        ref={scrollControllerRef}
        className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide pb-4"
      >
        {!activeChat || !activeChat.messages || activeChat.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-50">
            <div className="w-16 h-16 rounded-full bg-pastel-blue/20 flex items-center justify-center" style={{ color: 'var(--text-primary)' }}>
              <MessageSquare className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-serif italic" style={{ color: 'var(--text-primary)' }}>Assalamu Alaikum</p>
              <p className="text-xs max-w-[200px] mx-auto" style={{ color: 'var(--text-primary)' }}>
                I am here to listen and guide you with the wisdom of the Qur'an and Sunnah. How can I help you today?
              </p>
            </div>
          </div>
        ) : (
          activeChat.messages?.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed relative group ${
                m.role === 'user' 
                  ? 'bg-pastel-beige/30 text-soul-ink rounded-tr-none' 
                  : 'bg-pastel-blue/30 text-soul-ink rounded-tl-none'
              }`} style={{ color: 'var(--text-primary)' }}>
                {m.role === 'model' && (
                  <div className="absolute -right-10 top-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => onToggleStar(m, activeChat.id, activeChat.title)}
                      className={`p-1.5 rounded-full glass-card transition-all ${
                        isStarred(m) ? 'text-yellow-500' : 'text-soul-ink/20 hover:text-soul-ink/40'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isStarred(m) ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={() => copyToClipboard(m.text, m.timestamp)}
                      className="p-1.5 rounded-full glass-card text-soul-ink/20 hover:text-soul-ink/40 transition-all"
                    >
                      {copyingId === m.timestamp ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                )}
                {m.text.split('\n').map((line, idx) => (
                  <p key={idx} className={line.trim() === '' ? 'h-2' : 'mb-1 last:mb-0'}>
                    {line}
                  </p>
                ))}
              </div>
            </motion.div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-pastel-blue/40 px-4 py-3 rounded-3xl rounded-tl-none flex gap-1">
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-soul-ink/40" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-soul-ink/40" />
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-soul-ink/40" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Privacy Notice */}
      <p className="text-[9px] text-center text-soul-ink/30 uppercase tracking-widest py-2">
        Chats are stored only on your device and never shared
      </p>

      {/* Input Area */}
      <div className="flex items-center gap-2 pt-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isListening ? "Listening..." : "Ask AI Sheikh..."}
            className={`w-full glass-card rounded-full py-4 pl-6 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-pastel-blue transition-all ${
              isListening ? 'ring-2 ring-pastel-green' : ''
            }`}
            style={{ color: 'var(--text-primary)' }}
          />
          <button 
            onClick={handleMicClick}
            className={`absolute right-4 top-1/2 -translate-y-1/2 transition-all ${
              isListening ? 'text-pastel-green animate-pulse' : 'text-soul-ink/30 hover:text-soul-ink'
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={handleSend}
          disabled={!inputText.trim() || isLoading}
          className={`p-4 rounded-full transition-all ${
            inputText.trim() && !isLoading 
              ? 'bg-soul-ink text-white shadow-lg shadow-soul-ink/20' 
              : 'bg-soul-ink/10 text-soul-ink/20'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      {/* Permission Dialogs */}
      <AnimatePresence>
        {showSaveMemoryDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-soul-ink/20 backdrop-blur-sm rounded-3xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 shadow-2xl max-w-xs w-full text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-pastel-beige/30 flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-soul-ink/60" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Save to Memory?</h4>
                <p className="text-sm opacity-60 leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  Save key facts from this chat (names, struggles, goals) so I remember your journey better in future chats. Stored only on your device — fully private.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={extractAndSaveMemory}
                  className="w-full py-3 rounded-xl bg-soul-ink text-white font-bold text-sm hover:bg-soul-ink/80 transition-all"
                >
                  Save Key Facts
                </button>
                <button
                  onClick={() => setShowSaveMemoryDialog(false)}
                  className="w-full py-3 rounded-xl bg-soul-ink/5 text-soul-ink/60 font-bold text-sm hover:bg-soul-ink/10 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {permissionError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-soul-ink/20 backdrop-blur-sm rounded-3xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 shadow-2xl max-w-xs w-full text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-pastel-blue/30 flex items-center justify-center mx-auto">
                <Mic className="w-8 h-8 text-soul-ink/60" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  {permissionError === 'permanent' ? 'Permission Required' : 'Microphone Access'}
                </h4>
                <p className="text-sm opacity-60 leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {permissionError === 'permanent' 
                    ? 'Microphone permission was denied. Please enable it in your browser settings to use voice chat.'
                    : 'Microphone access helps you speak to AI Sheikh. Would you like to allow it?'}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                {permissionError === 'denied' ? (
                  <button
                    onClick={handleMicClick}
                    className="w-full py-3 rounded-xl bg-soul-ink text-white font-bold text-sm hover:bg-soul-ink/80 transition-all"
                  >
                    Allow Access
                  </button>
                ) : (
                  <button
                    onClick={() => alert('Please open your browser settings to enable microphone access.')}
                    className="w-full py-3 rounded-xl bg-soul-ink text-white font-bold text-sm hover:bg-soul-ink/80 transition-all"
                  >
                    Open Settings
                  </button>
                )}
                <button
                  onClick={() => setPermissionError(null)}
                  className="w-full py-3 rounded-xl bg-soul-ink/5 text-soul-ink/60 font-bold text-sm hover:bg-soul-ink/10 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessageSquare = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
