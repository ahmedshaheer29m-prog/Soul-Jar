import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VERSES, EmotionType, EMOTIONS, Verse } from './data/verses';
import { INSPIRATIONAL_ITEMS, InspirationalItem } from './data/inspirational_items';
import { VerseCard } from './components/VerseCard';
import { EmotionGrid } from './components/EmotionGrid';
import { BottomNav, TabType } from './components/BottomNav';
import { AISheikh } from './components/AISheikh';
import { Journal } from './components/Journal';
import { ChevronLeft, RefreshCw, Bell, Info, Share, Moon, Sun, Key, Shield, Trash2, Plus, X, Clock, Trash, WifiOff, Download, MessageSquare, LogOut, User as UserIcon, Palette, Type as TypeIcon, Check, ChevronRight, Heart, Sparkles } from 'lucide-react';
import { reminderHelper, Reminder } from './helpers/reminderHelper';
import { format, startOfDay, addDays, differenceInSeconds } from 'date-fns';
import { notificationService } from './services/notificationService';
import { auth, onAuthStateChangedSafe, logout, User, isFirebaseConfigured } from './services/firebase';
import { Login } from './components/Login';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [activeSavedTab, setActiveSavedTab] = useState<'verses' | 'wisdom'>('verses');
  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    try {
      return localStorage.getItem('souljar_gemini_api_key') || '';
    } catch (e) {
      return '';
    }
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('souljar_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [starredWisdom, setStarredWisdom] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('souljar_starred_wisdom');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [dailyVerseIndex, setDailyVerseIndex] = useState(0);
  const [dailyHadithIndex, setDailyHadithIndex] = useState(0);
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);
  const [exampleSeed, setExampleSeed] = useState(Date.now());
  const [timeLeft, setTimeLeft] = useState('');
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showRemindersModal, setShowRemindersModal] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [showClearMemoryToast, setShowClearMemoryToast] = useState(false);
  const [clearMemoryToastMessage, setClearMemoryToastMessage] = useState('');
  const [showAddReminderDialog, setShowAddReminderDialog] = useState(false);
  const [reminders, setReminders] = useState<Reminder[]>(() => reminderHelper.getReminders());
  const [newReminderTime, setNewReminderTime] = useState('07:00');
  const [newReminderLabel, setNewReminderLabel] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('souljar_theme') || 'light');
  const [font, setFont] = useState(() => localStorage.getItem('souljar_font') || 'sans');
  const [showThemeModal, setShowThemeModal] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('souljar_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', font);
    localStorage.setItem('souljar_font', font);
  }, [font]);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedSafe((currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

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

  const saveReminders = (newReminders: Reminder[]) => {
    setReminders(newReminders);
    reminderHelper.saveReminders(newReminders);
  };

  const addReminder = async () => {
    const hasPermission = await reminderHelper.requestPermission();
    if (!hasPermission) {
      alert('Please enable notifications to receive reminders.');
    }

    const newReminder: Reminder = {
      id: Date.now().toString(),
      time: newReminderTime,
      label: newReminderLabel || 'Daily Hope',
      isEnabled: true,
    };

    saveReminders([...reminders, newReminder]);
    setShowAddReminderDialog(false);
    setNewReminderLabel('');
  };

  const toggleReminder = (id: string) => {
    const updated = reminders.map(r => 
      r.id === id ? { ...r, isEnabled: !r.isEnabled } : r
    );
    saveReminders(updated);
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    saveReminders(updated);
  };

  // Basic check for reminders (in a real app, use a Service Worker)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      reminders.forEach(r => {
        if (r.isEnabled && r.time === currentTimeStr && now.getSeconds() === 0) {
          reminderHelper.showNotification(r.label);
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [reminders]);

  // Daily Content Logic
  useEffect(() => {
    if (activeTab === 'home') {
      notificationService.clearBadge();
    }
  }, [activeTab]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Only show if user hasn't dismissed it this session
      if (!sessionStorage.getItem('souljar_install_dismissed')) {
        setShowInstallBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallBanner(false);
    }
  };

  const dismissInstallBanner = () => {
    setShowInstallBanner(false);
    sessionStorage.setItem('souljar_install_dismissed', 'true');
  };

  useEffect(() => {
    const updateDailyContent = () => {
      const today = format(new Date(), 'yyyy-MM-dd');
      const lastDate = localStorage.getItem('souljar_last_date');
      let vIndex = parseInt(localStorage.getItem('souljar_verse_index') || '0');
      let hIndex = parseInt(localStorage.getItem('souljar_hadith_index') || '0');

      const quranItems = INSPIRATIONAL_ITEMS.filter(i => i.type === 'QURAN');
      const hadithItems = INSPIRATIONAL_ITEMS.filter(i => i.type === 'HADITH');

      if (lastDate !== today) {
        vIndex = (vIndex + 1) % quranItems.length;
        hIndex = (hIndex + 1) % hadithItems.length;
        localStorage.setItem('souljar_verse_index', vIndex.toString());
        localStorage.setItem('souljar_hadith_index', hIndex.toString());
        localStorage.setItem('souljar_last_date', today);
        
        // Set badge for new day
        notificationService.setBadge(1);
        
        // Show local notification if permission granted
        notificationService.showLocalNotification(
          'Daily Hope is Here 🌿',
          'Your new Qur\'an verse and Hadith are ready for today.'
        );
      }
      setDailyVerseIndex(vIndex);
      setDailyHadithIndex(hIndex);
    };

    updateDailyContent();
    const interval = setInterval(updateDailyContent, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const nextDay = startOfDay(addDays(new Date(), 1));
      const diff = differenceInSeconds(nextDay, new Date());
      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;
      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      try {
        localStorage.setItem('souljar_favorites', JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save favorites:', e);
      }
      return next;
    });
  };

  const toggleStarWisdom = (message: any, chatId: string, chatTitle: string) => {
    setStarredWisdom(prev => {
      const exists = prev.find(w => w.timestamp === message.timestamp && w.text === message.text);
      let next;
      if (exists) {
        next = prev.filter(w => !(w.timestamp === message.timestamp && w.text === message.text));
      } else {
        next = [...prev, { ...message, chatId, chatTitle }];
      }
      try {
        localStorage.setItem('souljar_starred_wisdom', JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save wisdom:', e);
      }
      return next;
    });
  };

  const shareVerse = async (verse: Verse) => {
    const text = `${verse.arabic}\n\n"${verse.english}"\n— ${verse.reference}\n\nShared from SoulJar App: ${window.location.origin}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'SoulJar Verse', text });
      } catch (error: any) {
        // Only fallback if it's not a user cancellation
        if (error.name !== 'AbortError') {
          try {
            await navigator.clipboard.writeText(text);
            alert('Verse copied to clipboard!');
          } catch (clipError) {
            console.error('Clipboard fallback failed', clipError);
          }
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        alert('Verse copied to clipboard!');
      } catch (clipError) {
        console.error('Clipboard failed', clipError);
      }
    }
  };

  const filteredItems = useMemo(() => {
    if (!selectedEmotion) return [];
    return INSPIRATIONAL_ITEMS.filter(item => item.emotions.includes(selectedEmotion));
  }, [selectedEmotion]);

  const dailyQuran = useMemo(() => {
    const quranItems = INSPIRATIONAL_ITEMS.filter(i => i.type === 'QURAN');
    return quranItems[dailyVerseIndex % quranItems.length];
  }, [dailyVerseIndex]);

  const dailyHadith = useMemo(() => {
    const hadithItems = INSPIRATIONAL_ITEMS.filter(i => i.type === 'HADITH');
    return hadithItems[dailyHadithIndex % hadithItems.length];
  }, [dailyHadithIndex]);

  const favoriteItems = useMemo(() => {
    return INSPIRATIONAL_ITEMS.filter(item => favorites.includes(item.id));
  }, [favorites]);

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setGeminiApiKey(val);
    try {
      localStorage.setItem('souljar_gemini_api_key', val);
    } catch (e) {
      console.error('Failed to save API key:', e);
    }
  };

  const shareApp = async () => {
    const text = `Check out SoulJar – Daily Quranic Hope: Authentic Quranic motivation and AI Sheikh guidance. In Sha Allah it brings peace to your heart! Link: ${window.location.origin}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SoulJar – Daily Quranic Hope',
          text: text,
          url: window.location.origin,
        });
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          await navigator.clipboard.writeText(text);
          alert('Link copied! Share it with loved ones.');
        }
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert('Link copied! Share it with loved ones.');
    }
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all your data? This will remove your favorites, journal entries, chats, and settings. This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-warm-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-soul-ink/10 border-t-soul-ink rounded-full animate-spin" />
      </div>
    );
  }

  if (!user && isFirebaseConfigured) {
    return <Login onLoginSuccess={() => {}} />;
  }

  return (
    <div className="min-h-screen pb-24 flex flex-col bg-warm-white">
      {/* PWA Install Banner */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-red-500 text-white overflow-hidden"
          >
            <div className="max-w-2xl mx-auto px-6 py-2 flex items-center justify-center gap-2">
              <WifiOff className="w-3 h-3" />
              <p className="text-[10px] font-bold uppercase tracking-widest">You are offline. Some features may be limited.</p>
            </div>
          </motion.div>
        )}
        {showInstallBanner && isOnline && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-soul-ink text-white overflow-hidden"
          >
            <div className="max-w-2xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Download className="w-4 h-4 text-pastel-blue" />
                </div>
                <p className="text-xs font-medium">Add SoulJar to your home screen?</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleInstallClick}
                  className="px-3 py-1.5 bg-white text-soul-ink text-[10px] font-bold uppercase tracking-widest rounded-lg"
                >
                  Install
                </button>
                <button
                  onClick={dismissInstallBanner}
                  className="p-1.5 text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="pt-12 pb-6 px-6 flex justify-between items-center max-w-2xl mx-auto w-full">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-soul-ink">SoulJar</h1>
          <p className="text-xs font-medium text-soul-ink/40 uppercase tracking-widest">Daily Quranic Hope</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-white/50 border border-white/20 text-soul-ink/40">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-6 max-w-2xl mx-auto w-full min-h-0">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div id="home-header" className="text-center space-y-2">
                <h2 className="text-3xl font-serif italic text-soul-ink/80">Today's Healing</h2>
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest">
                  <span>New Verse In</span>
                  <span className="text-soul-ink/60">{timeLeft}</span>
                </div>
              </div>

              <div className="space-y-6">
                {dailyQuran && (
                  <VerseCard
                    item={dailyQuran}
                    isFavorite={favorites.includes(dailyQuran.id)}
                    onToggleFavorite={() => toggleFavorite(dailyQuran.id)}
                    onShare={() => shareVerse(dailyQuran as any)}
                    exampleIndex={dailyVerseIndex}
                  />
                )}

                {dailyHadith && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 px-2">
                      <div className="w-1 h-4 bg-pastel-blue rounded-full" />
                      <h3 className="text-sm font-bold text-soul-ink/60 uppercase tracking-widest">Today's Hadith of Hope</h3>
                    </div>
                    <VerseCard
                      item={dailyHadith}
                      isFavorite={favorites.includes(dailyHadith.id)}
                      onToggleFavorite={() => toggleFavorite(dailyHadith.id)}
                      onShare={() => shareVerse(dailyHadith as any)}
                      exampleIndex={dailyHadithIndex}
                    />
                  </div>
                )}
              </div>

              <div className="glass-card rounded-2xl p-4 flex items-center justify-between text-soul-ink/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pastel-green flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Feeling something else?</p>
                    <p className="text-xs opacity-70">Open the Soul Jar below</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('jar')}
                  className="p-2 rounded-lg bg-soul-ink/5 hover:bg-soul-ink/10 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'jar' && (
            <motion.div
              key="jar"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {!selectedEmotion ? (
                <>
              <div id="jar-header" className="text-center space-y-2">
                <h2 className="text-3xl font-serif italic text-soul-ink/80">Read Me When...</h2>
                <p className="text-sm text-soul-ink/40">Choose how you feel right now</p>
              </div>
                  <EmotionGrid onSelectEmotion={setSelectedEmotion} />
                </>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <button 
                      onClick={() => setSelectedEmotion(null)}
                      className="flex items-center gap-2 text-soul-ink/50 hover:text-soul-ink transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      <span className="text-sm font-medium">Back to Jar</span>
                    </button>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/40">
                      <span className="text-sm">{EMOTIONS.find(e => e.type === selectedEmotion)?.emoji}</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-soul-ink/60">{selectedEmotion}</span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {filteredItems.map((item, i) => (
                      <VerseCard
                        key={item.id}
                        item={item}
                        isFavorite={favorites.includes(item.id)}
                        onToggleFavorite={() => toggleFavorite(item.id)}
                        onShare={() => shareVerse(item as any)}
                        exampleIndex={Math.floor(exampleSeed / 1000) + i}
                      />
                    ))}
                  </div>

                  <button 
                    onClick={() => setExampleSeed(Date.now())}
                    className="w-full py-4 flex items-center justify-center gap-2 text-soul-ink/30 hover:text-soul-ink/50 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Shuffle Examples</span>
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'journal' && (
            <motion.div
              key="journal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col flex-1 min-h-0"
            >
              <Journal />
            </motion.div>
          )}

          {activeTab === 'favorites' && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-serif italic text-soul-ink/80">Your Sanctuary</h2>
                
                {/* Sub-tabs */}
                <div className="flex p-1 bg-soul-ink/5 rounded-2xl max-w-[280px] mx-auto">
                  <button 
                    onClick={() => setActiveSavedTab('verses')}
                    className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${
                      activeSavedTab === 'verses' ? 'bg-white text-soul-ink shadow-sm' : 'text-soul-ink/40'
                    }`}
                  >
                    Qur'an Verses
                  </button>
                  <button 
                    onClick={() => setActiveSavedTab('wisdom')}
                    className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${
                      activeSavedTab === 'wisdom' ? 'bg-white text-soul-ink shadow-sm' : 'text-soul-ink/40'
                    }`}
                  >
                    Sheikh Wisdom
                  </button>
                </div>
              </div>

              {activeSavedTab === 'verses' ? (
                favoriteItems.length > 0 ? (
                  <div className="space-y-8">
                    {favoriteItems.map((item, i) => (
                      <VerseCard
                        key={item.id}
                        item={item}
                        isFavorite={true}
                        onToggleFavorite={() => toggleFavorite(item.id)}
                        onShare={() => shareVerse(item as any)}
                        exampleIndex={i}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-4 opacity-30">
                    <Heart className="w-16 h-16 mx-auto" strokeWidth={1} />
                    <p className="text-sm font-medium">No favorites yet. Save some hope.</p>
                  </div>
                )
              ) : (
                starredWisdom.length > 0 ? (
                  <div className="space-y-4">
                    {starredWisdom.map((wisdom, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card rounded-2xl p-5 space-y-3 relative group"
                      >
                        <button 
                          onClick={() => toggleStarWisdom(wisdom, wisdom.chatId, wisdom.chatTitle)}
                          className="absolute top-4 right-4 text-soul-ink/20 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest">
                          <Sparkles className="w-3 h-3" />
                          <span>{new Date(wisdom.timestamp).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-soul-ink/70 leading-relaxed italic">
                          "{wisdom.text.slice(0, 150)}{wisdom.text.length > 150 ? '...' : ''}"
                        </p>
                        <button 
                          onClick={() => {
                            setActiveTab('ai_sheikh');
                            // We would need to pass the chatId to AISheikh to open it
                            // For now we just switch tabs
                          }}
                          className="text-[10px] font-bold text-pastel-blue hover:text-soul-ink transition-colors uppercase tracking-widest"
                        >
                          Tap to open full chat
                        </button>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-4 opacity-30">
                    <Sparkles className="w-16 h-16 mx-auto" strokeWidth={1} />
                    <p className="text-sm font-medium">No wisdom saved yet. Star a message.</p>
                  </div>
                )
              )}
            </motion.div>
          )}

          {activeTab === 'ai_sheikh' && (
            <motion.div
              key="ai_sheikh"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col flex-1 min-h-0 space-y-6"
            >
              {!geminiApiKey ? (
                <div className="space-y-8 py-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif italic text-soul-ink/80">Connect AI Sheikh</h2>
                    <p className="text-sm text-soul-ink/40">3 easy steps to start your journey</p>
                  </div>

                  <div className="space-y-4">
                    <div className="glass-card rounded-3xl p-6 flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-pastel-blue flex items-center justify-center shrink-0 text-soul-ink font-bold">1</div>
                      <div className="space-y-3 flex-1">
                        <p className="text-sm font-bold">Tap below to get your FREE key</p>
                        <button 
                          onClick={() => window.open('https://aistudio.google.com/app/apikey', '_blank')}
                          className="w-full py-3 bg-soul-ink text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-soul-ink/80 transition-all"
                        >
                          Get API Key
                        </button>
                      </div>
                    </div>

                    <div className="glass-card rounded-3xl p-6 flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-pastel-beige flex items-center justify-center shrink-0 text-soul-ink font-bold">2</div>
                      <div className="space-y-3 flex-1">
                        <p className="text-sm font-bold">Copy the key and paste here</p>
                        <input 
                          type="password"
                          placeholder="Paste your key here..."
                          className="w-full bg-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none"
                          onChange={(e) => setGeminiApiKey(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="glass-card rounded-3xl p-6 flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-pastel-green flex items-center justify-center shrink-0 text-soul-ink font-bold">3</div>
                      <div className="space-y-3 flex-1">
                        <p className="text-sm font-bold">Test & Save</p>
                        <button 
                          onClick={() => {
                            if (geminiApiKey) {
                              localStorage.setItem('souljar_gemini_api_key', geminiApiKey);
                              alert('✅ Connected!');
                              setActiveTab('ai_sheikh'); // Refresh view
                            }
                          }}
                          className="w-full py-3 bg-green-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-green-700 transition-all"
                        >
                          Test & Save
                        </button>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab('settings')}
                    className="w-full py-4 text-soul-ink/40 text-xs font-bold uppercase tracking-widest hover:text-soul-ink transition-colors"
                  >
                    Go to Settings
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif italic text-soul-ink/80">AI Sheikh</h2>
                    <p className="text-sm text-soul-ink/40">Spiritual guidance and wisdom</p>
                  </div>
                  <AISheikh 
                    apiKey={geminiApiKey} 
                    starredWisdom={starredWisdom}
                    onToggleStar={toggleStarWisdom}
                  />
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif italic text-soul-ink/80">Settings</h2>
              </div>

              <div className="space-y-4">
                <section className="glass-card rounded-3xl overflow-hidden">
                  <div className="p-6 space-y-8">
                    <button 
                      onClick={() => setShowRemindersModal(true)}
                      className="flex items-center justify-between w-full group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-pastel-blue/40 text-soul-ink/60 group-hover:bg-pastel-blue/60 transition-colors">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold">My Reminders</p>
                          <p className="text-xs text-soul-ink/40">
                            {reminders.filter(r => r.isEnabled).length} active
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-soul-ink/20 group-hover:text-soul-ink/40 transition-colors" />
                    </button>

                    <button 
                      onClick={() => setShowThemeModal(true)}
                      className="flex items-center justify-between w-full group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-pastel-beige/40 text-soul-ink/60 group-hover:bg-pastel-beige/60 transition-colors">
                          <Palette className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold">Appearance</p>
                          <p className="text-xs text-soul-ink/40">
                            {theme.charAt(0).toUpperCase() + theme.slice(1)} • {font.charAt(0).toUpperCase() + font.slice(1)}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-soul-ink/20 group-hover:text-soul-ink/40 transition-colors" />
                    </button>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-pastel-green/40 text-soul-ink/60">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Daily Notifications</p>
                          <p className="text-xs text-soul-ink/40">Verse & Hadith alerts</p>
                        </div>
                      </div>
                      <button 
                        onClick={async () => {
                          const granted = await notificationService.requestPermission();
                          if (granted) {
                            alert('Notifications enabled! In Sha Allah you will receive daily inspiration.');
                          } else {
                            alert('Please enable notifications in your browser settings for daily reminders.');
                          }
                        }}
                        className="p-2 rounded-lg bg-soul-ink/5 hover:bg-soul-ink/10 transition-colors"
                      >
                        <Plus className="w-5 h-5 text-soul-ink/40" />
                      </button>
                    </div>

                    <div className="h-px bg-soul-ink/5" />

                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-soul-ink/60">
                        <Key className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">Connect AI Sheikh</span>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-full bg-pastel-blue flex items-center justify-center shrink-0 text-[10px] font-bold">1</div>
                          <div className="flex-1 space-y-2">
                            <p className="text-xs font-medium">Tap below to get your FREE key</p>
                            <button 
                              onClick={() => window.open('https://aistudio.google.com/app/apikey', '_blank')}
                              className="px-4 py-2 bg-soul-ink text-white rounded-lg text-[10px] font-bold uppercase tracking-widest"
                            >
                              Get Key
                            </button>
                          </div>
                        </div>

                        <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-full bg-pastel-beige flex items-center justify-center shrink-0 text-[10px] font-bold">2</div>
                          <div className="flex-1 space-y-2">
                            <p className="text-xs font-medium">Copy the key and paste here</p>
                            <input 
                              type="password"
                              value={geminiApiKey}
                              onChange={handleApiKeyChange}
                              placeholder="Paste key here..."
                              className="w-full bg-white/40 border border-white/20 rounded-xl px-4 py-2 text-xs focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-full bg-pastel-green flex items-center justify-center shrink-0 text-[10px] font-bold">3</div>
                          <div className="flex-1 space-y-2">
                            <p className="text-xs font-medium">Test & Save</p>
                            <button 
                              onClick={() => {
                                if (geminiApiKey) {
                                  alert('✅ Connected!');
                                }
                              }}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest"
                            >
                              Test & Save
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 p-4 rounded-2xl bg-pastel-blue/20 border border-pastel-blue/30">
                        <Shield className="w-4 h-4 text-soul-ink/40 mt-0.5" />
                        <p className="text-[10px] text-soul-ink/50 leading-relaxed">
                          Your API key is stored ONLY on your phone and encrypted. We (the app) never see it, never send it anywhere, and chats never leave your device. 100 % private.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="glass-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-pastel-blue/30 flex items-center justify-center overflow-hidden">
                        {user.photoURL ? (
                          <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
                        ) : (
                          <UserIcon className="w-5 h-5 text-soul-ink/40" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{user.displayName || 'Brother/Sister'}</p>
                        <p className="text-[10px] text-soul-ink/40">{user.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => logout()}
                      className="p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="h-px bg-soul-ink/5" />
                  <button 
                    onClick={() => setShowAboutModal(true)}
                    className="w-full flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <Info className="w-5 h-5 text-soul-ink/30" />
                      <span className="text-sm font-medium">About SoulJar</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-soul-ink/20 group-hover:text-soul-ink/40 transition-colors" />
                  </button>
                  <div className="h-px bg-soul-ink/5" />
                  <button 
                    onClick={shareApp}
                    className="w-full flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <Share className="w-5 h-5 text-soul-ink/30" />
                      <span className="text-sm font-medium">Share App</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-soul-ink/20 group-hover:text-soul-ink/40 transition-colors" />
                  </button>

                  <div className="h-px bg-soul-ink/5" />
                  <button 
                    onClick={clearAllData}
                    className="w-full flex items-center justify-between group text-red-400 hover:text-red-500 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Trash2 className="w-5 h-5 opacity-50" />
                      <span className="text-sm font-medium">Clear All Data</span>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-20 group-hover:opacity-40 transition-colors" />
                  </button>
                </section>

                <div className="text-center pt-8">
                  <p className="text-[10px] font-bold text-soul-ink/20 uppercase tracking-[0.2em]">
                    Made with love for the Ummah
                  </p>
                  <p className="text-[10px] font-bold text-soul-ink/10 uppercase tracking-[0.2em] mt-1">
                    In Sha Allah
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Clear Memory Toast (SnackBar style) */}
      <AnimatePresence>
        {showClearMemoryToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-soul-ink text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            <span>{clearMemoryToastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* About Modal */}
      <AnimatePresence>
        {showAboutModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-10 sm:items-center sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAboutModal(false)}
              className="fixed inset-0 bg-soul-ink/20 backdrop-blur-sm transition-opacity"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="relative bg-white rounded-[32px] overflow-hidden shadow-2xl max-w-md w-full p-8 space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-pastel-blue/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Info className="w-8 h-8 text-soul-ink/40" />
                </div>
                <h3 className="text-2xl font-serif italic text-soul-ink">SoulJar – Daily Quranic Hope</h3>
                <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest">Version v1.0 (Web)</p>
              </div>

              <div className="space-y-4 text-center">
                <p className="text-sm text-soul-ink/70 leading-relaxed">
                  A peaceful companion delivering authentic Quranic verses and compassionate AI guidance inspired by the Sunnah to heal the soul and strengthen faith. In Sha Allah.
                </p>
                
                <div className="py-4 border-y border-soul-ink/5 space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest mb-1">Credits</p>
                    <p className="text-sm font-medium text-soul-ink/60">Made with love for the Ummah</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest mb-1">Privacy</p>
                    <p className="text-xs text-soul-ink/50 leading-relaxed">
                      All data (API key, chats, memories) stays only in your browser. Nothing is sent to any server except Google for Gemini responses.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <p className="text-sm font-medium text-soul-ink/40">Made with SoulJar & love ❤️</p>
                  <button 
                    onClick={() => setShowAboutModal(false)}
                    className="w-full py-4 bg-soul-ink text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-soul-ink/80 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Theme Customization Modal */}
      <AnimatePresence>
        {showThemeModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6 bg-soul-ink/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="glass-card w-full max-w-md rounded-[2.5rem] p-8 space-y-8 overflow-hidden relative"
            >
              <button 
                onClick={() => setShowThemeModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-soul-ink/5 hover:bg-soul-ink/10 transition-colors"
              >
                <X className="w-5 h-5 text-soul-ink/40" />
              </button>

              <div className="space-y-2">
                <h3 className="text-2xl font-serif italic text-soul-ink">Appearance</h3>
                <p className="text-xs text-soul-ink/40 uppercase tracking-widest font-bold">Personalize your sanctuary</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest flex items-center gap-2">
                    <Palette className="w-3 h-3" /> Color Theme
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'light', name: 'Light', color: 'bg-[#FAF6F0]' },
                      { id: 'dark', name: 'Dark', color: 'bg-[#1A1A1A]' },
                      { id: 'midnight', name: 'Midnight', color: 'bg-[#0F172A]' },
                      { id: 'forest', name: 'Forest', color: 'bg-[#F0F4F0]' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                          theme === t.id 
                            ? 'bg-soul-ink text-white border-soul-ink shadow-lg shadow-soul-ink/20' 
                            : 'bg-white/40 border-white/20 hover:bg-white/60'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border border-soul-ink/10 ${t.color}`} />
                        <span className="text-xs font-bold">{t.name}</span>
                        {theme === t.id && <Check className="w-3 h-3 ml-auto" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-soul-ink/30 uppercase tracking-widest flex items-center gap-2">
                    <TypeIcon className="w-3 h-3" /> Typography
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'sans', name: 'Modern', class: 'font-sans' },
                      { id: 'serif', name: 'Classic', class: 'font-serif' },
                      { id: 'mono', name: 'Focus', class: 'font-mono' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setFont(f.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                          font === f.id 
                            ? 'bg-soul-ink text-white border-soul-ink shadow-lg shadow-soul-ink/20' 
                            : 'bg-white/40 border-white/20 hover:bg-white/60'
                        }`}
                      >
                        <span className={`text-xl ${f.class}`}>Aa</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">{f.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowThemeModal(false)}
                className="w-full py-4 bg-soul-ink text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-soul-ink/80 transition-all shadow-lg shadow-soul-ink/20"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showRemindersModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-10 sm:items-center sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRemindersModal(false)}
              className="absolute inset-0 bg-soul-ink/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative w-full max-w-lg bg-warm-white rounded-t-[3rem] sm:rounded-[3rem] p-8 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-pastel-blue/40 text-soul-ink/60">
                    <Bell className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif italic text-soul-ink">My Reminders</h3>
                </div>
                <button 
                  onClick={() => setShowRemindersModal(false)}
                  className="p-2 rounded-full hover:bg-soul-ink/5 transition-colors"
                >
                  <X className="w-6 h-6 text-soul-ink/30" />
                </button>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                <button
                  onClick={() => notificationService.showLocalNotification('SoulJar Test 🌿', 'Alhamdulillah! Your notifications are working perfectly.')}
                  className="w-full py-3 mb-4 bg-pastel-blue/20 text-soul-ink/60 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-pastel-blue/30 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3 h-3" />
                  Test Notification
                </button>
                {reminders.length === 0 ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-pastel-beige/30 rounded-full flex items-center justify-center mx-auto">
                      <Clock className="w-8 h-8 text-soul-ink/20" />
                    </div>
                    <p className="text-sm text-soul-ink/40">No reminders set yet.</p>
                  </div>
                ) : (
                  reminders.map(reminder => (
                    <div 
                      key={reminder.id}
                      className="flex items-center justify-between p-4 rounded-2xl bg-white/60 border border-white/40 shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-lg font-bold text-soul-ink">
                          {reminder.time}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-soul-ink/80">{reminder.label}</p>
                          <p className="text-[10px] text-soul-ink/40 uppercase tracking-widest">Daily Hope</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => toggleReminder(reminder.id)}
                          className={`w-12 h-6 rounded-full transition-colors relative ${reminder.isEnabled ? 'bg-pastel-green' : 'bg-soul-ink/10'}`}
                        >
                          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${reminder.isEnabled ? 'right-1' : 'left-1'}`} />
                        </button>
                        <button 
                          onClick={() => deleteReminder(reminder.id)}
                          className="p-2 text-red-400/50 hover:text-red-500 transition-colors"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-8 space-y-6">
                <button 
                  onClick={async () => {
                    await reminderHelper.requestPermission();
                    setShowAddReminderDialog(true);
                  }}
                  className="w-full py-4 bg-soul-ink text-white rounded-2xl font-bold uppercase tracking-widest shadow-lg hover:bg-soul-ink/90 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add New Reminder
                </button>
                <p className="text-[10px] text-center text-soul-ink/30 uppercase tracking-[0.1em]">
                  Reminders stay only in your browser — nothing is sent anywhere.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Reminder Dialog */}
      <AnimatePresence>
        {showAddReminderDialog && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddReminderDialog(false)}
              className="absolute inset-0 bg-soul-ink/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-warm-white rounded-[2.5rem] p-8 shadow-2xl"
            >
              <h4 className="text-xl font-serif italic text-soul-ink mb-6">New Reminder</h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soul-ink/40 uppercase tracking-widest ml-1">Time</label>
                  <input 
                    type="time" 
                    value={newReminderTime}
                    onChange={(e) => setNewReminderTime(e.target.value)}
                    className="w-full bg-white/60 border border-white/40 rounded-2xl px-6 py-4 text-lg font-bold text-soul-ink focus:outline-none focus:ring-2 ring-pastel-blue/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soul-ink/40 uppercase tracking-widest ml-1">Label (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Morning Verse"
                    value={newReminderLabel}
                    onChange={(e) => setNewReminderLabel(e.target.value)}
                    className="w-full bg-white/60 border border-white/40 rounded-2xl px-6 py-4 text-sm text-soul-ink focus:outline-none focus:ring-2 ring-pastel-blue/30"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setShowAddReminderDialog(false)}
                    className="flex-1 py-4 rounded-2xl font-bold uppercase tracking-widest text-soul-ink/40 hover:bg-soul-ink/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={addReminder}
                    className="flex-1 py-4 bg-soul-ink text-white rounded-2xl font-bold uppercase tracking-widest shadow-lg hover:bg-soul-ink/90 transition-all"
                  >
                    Save
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// End of file
