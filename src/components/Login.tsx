import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trophy, User, Users, ArrowRight, Mail, Lock, Loader2 } from "lucide-react";
import { MOCK_PLAYERS } from '@/data/mockPlayers';
import { auth, db } from '@/lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export function Login() {
  const { login } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [view, setView] = useState<'select' | 'team-login' | 'player-select' | 'firebase-auth'>('select');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleTeamDemoLogin = () => {
    login('team');
  };

  const handlePlayerDemoLogin = (playerId: string) => {
    login('player', playerId);
  };

  const handleFirebaseAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!auth || !db) {
      setError(t.login.firebaseError);
      setLoading(false);
      return;
    }

    try {
      if (authMode === 'register') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // Create user document
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          name: name,
          email: email,
          role: 'team', // Defaulting to team for new registrations
          createdAt: new Date().toISOString()
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // AuthContext listener will handle the rest
    } catch (err: any) {
      console.error(err);
      setError(err.message || t.login.authFailed);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md z-10 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/20 mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">ABBS</h1>
          <p className="text-slate-400">Asian Baseball Bridge System</p>
        </div>

        <Card className="bg-navy-900/80 border-navy-800 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-white text-center">
              {view === 'select' && t.login.welcome}
              {view === 'team-login' && t.login.teamPortal}
              {view === 'player-select' && t.login.selectPlayer}
              {view === 'firebase-auth' && (authMode === 'login' ? t.login.signIn : t.login.createAccount)}
            </CardTitle>
            <CardDescription className="text-center text-slate-400">
              {view === 'select' && t.login.selectPortal}
              {view === 'team-login' && t.login.accessDashboard}
              {view === 'player-select' && t.login.chooseDemo}
              {view === 'firebase-auth' && (authMode === 'login' ? t.login.enterCredentials : t.login.joinPlatform)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* MAIN SELECTION VIEW */}
            {view === 'select' && (
              <div className="grid grid-cols-1 gap-4">
                <button
                  onClick={() => setView('team-login')}
                  className="flex items-center p-4 rounded-xl bg-navy-800 border border-navy-700 hover:border-orange-500/50 hover:bg-navy-800/80 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-colors">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-white font-medium">{t.login.teamStaff}</h3>
                    <p className="text-xs text-slate-400">{t.login.teamStaffDesc}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                </button>

                <button
                  onClick={() => setView('player-select')}
                  className="flex items-center p-4 rounded-xl bg-navy-800 border border-navy-700 hover:border-orange-500/50 hover:bg-navy-800/80 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mr-4 group-hover:bg-emerald-500/20 transition-colors">
                    <User className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-white font-medium">{t.login.player}</h3>
                    <p className="text-xs text-slate-400">{t.login.playerDesc}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                </button>
              </div>
            )}

            {/* TEAM LOGIN OPTIONS */}
            {view === 'team-login' && (
              <div className="space-y-4">
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12"
                  onClick={() => setView('firebase-auth')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  {t.login.signInEmail}
                </Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-navy-800" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-navy-900 px-2 text-slate-500">{t.login.tryDemo}</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-navy-950 border border-navy-800 cursor-pointer hover:border-navy-700 transition-colors" onClick={handleTeamDemoLogin}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                      <span className="font-bold text-white">JD</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">John Doe (Demo)</p>
                      <p className="text-xs text-slate-500">Head Scout • Tokyo Giants</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 ml-auto" />
                  </div>
                </div>

                <Button 
                  variant="ghost" 
                  className="w-full text-slate-400 hover:text-white"
                  onClick={() => setView('select')}
                >
                  {t.login.back}
                </Button>
              </div>
            )}

            {/* FIREBASE AUTH FORM */}
            {view === 'firebase-auth' && (
              <form onSubmit={handleFirebaseAuth} className="space-y-4">
                {authMode === 'register' && (
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">{t.login.fullName}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        className="bg-navy-950 border-navy-800 pl-10 text-white"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">{t.login.email}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="bg-navy-950 border-navy-800 pl-10 text-white"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">{t.login.password}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="bg-navy-950 border-navy-800 pl-10 text-white"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  disabled={loading}
                >
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {authMode === 'login' ? t.login.signIn : t.login.createAccount}
                </Button>

                <div className="flex justify-between text-sm mt-4">
                  <button 
                    type="button"
                    className="text-slate-400 hover:text-white"
                    onClick={() => setView('team-login')}
                  >
                    {t.login.back}
                  </button>
                  <button 
                    type="button"
                    className="text-orange-400 hover:text-orange-300"
                    onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                  >
                    {authMode === 'login' ? t.login.createAccountLink : t.login.alreadyHaveAccount}
                  </button>
                </div>
              </form>
            )}

            {/* PLAYER SELECTION (DEMO ONLY FOR NOW) */}
            {view === 'player-select' && (
              <div className="space-y-3">
                <div className="max-h-60 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  {MOCK_PLAYERS.map(player => (
                    <button
                      key={player.id}
                      onClick={() => handlePlayerDemoLogin(player.id)}
                      className="w-full flex items-center p-3 rounded-lg bg-navy-950 border border-navy-800 hover:border-orange-500/30 hover:bg-navy-900 transition-all text-left"
                    >
                      <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden border border-navy-700 mr-3 shrink-0">
                        {player.img ? (
                          <img src={player.img} alt={player.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                            {player.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white truncate">{player.name}</p>
                        <p className="text-xs text-slate-500">{player.position} • {player.country}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  className="w-full text-slate-400 hover:text-white mt-2"
                  onClick={() => setView('select')}
                >
                  {t.login.back}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-center gap-4 text-sm text-slate-500">
          <button onClick={() => setLanguage('en')} className={`hover:text-white ${language === 'en' ? 'text-orange-500' : ''}`}>English</button>
          <span>•</span>
          <button onClick={() => setLanguage('ja')} className={`hover:text-white ${language === 'ja' ? 'text-orange-500' : ''}`}>日本語</button>
        </div>
      </div>
    </div>
  );
}
