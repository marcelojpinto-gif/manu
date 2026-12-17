import React, { useState, useEffect } from 'react';
import {
  Play,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Users,
  DollarSign,
  Film,
  Copy,
  Check,
  Layers,
  Loader2,
  AlertCircle,
  Globe
} from 'lucide-react';
import { supabase } from './supabaseClient';
import { LANGUAGES, TRANSLATIONS, DEMO_VIDEO_URL } from './data/mockData';
import VoxaLogo from './components/VoxaLogo';
import AuthModal from './components/AuthModal';
import PixCheckoutModal from './components/PixCheckoutModal';
import PlatformApp from './components/PlatformApp';

export default function App() {
  const [lang, setLang] = useState('pt-BR');
  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'app'
  const [demoCinemaMode, setDemoCinemaMode] = useState(false);

  // Estado do Simulador de Receita
  const [monthlyViews, setMonthlyViews] = useState(150000);
  const [clubMembers, setClubMembers] = useState(120);

  // Estado da Lista de Espera (Supabase)
  const [role, setRole] = useState('creator');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waitlistError, setWaitlistError] = useState('');
  const [copiedInvite, setCopiedInvite] = useState(false);

  // Modais e Sessão
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pixItem, setPixItem] = useState(null);
  const [user, setUser] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS['pt-BR'];
  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data?.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener?.subscription?.unsubscribe();
  }, []);

  // Cálculos do Simulador
  const mediaRevenue = (monthlyViews / 1000) * t.viewRate;
  const clubRevenue = clubMembers * t.memberPrice * 0.9;
  const shopRevenue = (monthlyViews / 1000) * t.shopRate;
  const totalRevenue = mediaRevenue + clubRevenue + shopRevenue;

  const formatMoney = (val) =>
    `${t.currency} ${val.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setWaitlistError('');

    const cleanHandle = handle.trim().startsWith('@')
      ? handle.trim().toLowerCase()
      : `@${handle.trim().toLowerCase()}`;

    try {
      if (supabase) {
        const { error } = await supabase.from('waitlist').insert({
          email: email.trim().toLowerCase(),
          handle: cleanHandle,
          role
        });
        if (error) throw error;
      } else {
        // Fallback local caso .env ainda não esteja configurado
        await new Promise((r) => setTimeout(r, 600));
      }
      setSubmitted(true);
    } catch (err) {
      setWaitlistError(t.errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2500);
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };

  if (viewMode === 'app') {
    return (
      <>
        <PlatformApp
          onBackToLanding={() => setViewMode('landing')}
          user={user}
          onOpenAuth={() => setShowAuthModal(true)}
          onLogout={handleLogout}
          onOpenPixCheckout={(item) => setPixItem(item)}
        />
        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onAuthSuccess={() => {}}
          />
        )}
        <PixCheckoutModal
          item={pixItem}
          onClose={() => setPixItem(null)}
        />
      </>
    );
  }

  return (
    <div dir={currentLangObj.dir} className="min-h-screen bg-[#090D16] text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <VoxaLogo dark />
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-600/15 text-red-400 border border-red-600/30">
              {t.beta}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-400">
            <a href="#architecture" className="hover:text-white transition">
              {t.navHow}
            </a>
            <a href="#monetization" className="hover:text-white transition">
              {t.navMonetization}
            </a>
            <button
              onClick={() => setViewMode('app')}
              className="text-slate-200 hover:text-red-400 transition cursor-pointer"
            >
              {t.navLiveApp}
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Seletor de Idioma */}
            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Idioma"
                className="pl-7 pr-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 focus:outline-none focus:border-red-500 cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <a
              href="#waitlist"
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition shadow-lg shadow-red-600/20"
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>{t.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            <span className="block text-white">{t.heroTitle1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-400">
              {t.heroTitle2}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
            {t.heroSub}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#waitlist"
              className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-2 transition shadow-xl shadow-red-600/25"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setViewMode('app')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition"
            >
              <Play className="w-4 h-4 text-red-500 fill-red-500" />
              <span>{t.ctaOpenApp}</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-slate-400 pt-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>{t.creatorsJoined}</span>
          </div>
        </div>

        {/* Demo Interativa do Player Híbrido */}
        <div className="lg:col-span-6">
          <div className="p-4 rounded-3xl bg-[#0D1322] border border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider uppercase text-red-400">
                {demoCinemaMode ? t.demoCinemaActive : t.demoFeedActive}
              </span>
              <button
                onClick={() => setDemoCinemaMode(!demoCinemaMode)}
                className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer transition"
              >
                {demoCinemaMode ? 'Voltar ao Corte' : t.demoWatchFull}
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video border border-slate-800">
              <video
                src={DEMO_VIDEO_URL}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 text-[10px] font-bold text-white">
                {demoCinemaMode ? t.demoResumed : t.demoClipTag}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
                <p className="text-xs sm:text-sm font-bold text-white">{t.demoClipTitle}</p>
                <p className="text-[11px] text-slate-400 mt-1">{t.demoHint}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 block">{t.demoStat1Label}</span>
                <span className="text-xs font-bold text-white">{t.demoStat1Val}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 block">{t.demoStat2Label}</span>
                <span className="text-xs font-bold text-white">{t.demoStat2Val}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 block">{t.demoStat3Label}</span>
                <span className="text-xs font-bold text-emerald-400">{t.demoStat3Val}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares da Arquitetura */}
      <section id="architecture" className="border-t border-slate-800/80 bg-[#0B101D] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t.pillarsTitle}</h2>
            <p className="text-sm text-slate-400">{t.pillarsSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Film, title: t.p1Title, desc: t.p1Desc },
              { icon: Layers, title: t.p2Title, desc: t.p2Desc },
              { icon: DollarSign, title: t.p3Title, desc: t.p3Desc }
            ].map((pillar, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#090D16] border border-slate-800 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-600/30 flex items-center justify-center text-red-500">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulador de Receita */}
      <section id="monetization" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0D1322] border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-bold text-emerald-400">
              {t.calcBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t.calcTitle}</h2>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">{t.calcViewsLabel}</span>
                  <span className="text-white font-bold">
                    {monthlyViews.toLocaleString('pt-BR')} views
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={2000000}
                  step={10000}
                  value={monthlyViews}
                  onChange={(e) => setMonthlyViews(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-300">{t.calcMembersLabel}</span>
                  <span className="text-white font-bold">{clubMembers} membros</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5000}
                  step={10}
                  value={clubMembers}
                  onChange={(e) => setClubMembers(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.calcEstTitle}
            </p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400">
                {formatMoney(totalRevenue)}
              </span>
              <span className="text-xs text-slate-500">{t.calcPerMonth}</span>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{t.calcRow1}</span>
                <span className="font-semibold text-slate-200">{formatMoney(mediaRevenue)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.calcRow2}</span>
                <span className="font-semibold text-slate-200">{formatMoney(clubRevenue)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.calcRow3}</span>
                <span className="font-semibold text-slate-200">{formatMoney(shopRevenue)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lista de Espera / Reserva de @arroba */}
      <section id="waitlist" className="max-w-xl mx-auto px-4 sm:px-6 pb-24">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1322] border border-slate-800 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-red-600/15 border border-red-600/30 text-[11px] font-bold text-red-400">
              {t.waitBadge}
            </span>
            <h2 className="text-2xl font-extrabold text-white">{t.waitTitle}</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{t.waitSub}</p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">{t.successTitle}</h3>
                <p className="text-xs text-slate-400">{t.successDesc}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  onClick={handleCopyInvite}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedInvite ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedInvite ? t.copiedBtn : t.copyBtn}
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setEmail('');
                    setHandle('');
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  {t.anotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleWaitlistSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setRole('creator')}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                    role === 'creator' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.roleCreator}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('viewer')}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                    role === 'viewer' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.roleViewer}
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  {t.handleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder={t.handlePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              {waitlistError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{waitlistError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.submittingBtn}</span>
                  </>
                ) : (
                  t.submitBtn
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex justify-center gap-6">
          <a href="#terms" className="hover:text-slate-300">
            {t.terms}
          </a>
          <a href="#privacy" className="hover:text-slate-300">
            {t.privacy}
          </a>
        </div>
        <p>{t.footer}</p>
      </footer>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={() => {}}
        />
      )}
    </div>
  );
}
