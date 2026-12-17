import React, { useState } from 'react';
import {
  ArrowLeft,
  Film,
  Clapperboard,
  Heart,
  MessageCircle,
  Bookmark,
  Volume2,
  VolumeX,
  BadgeCheck,
  ShoppingBag,
  Crown,
  Clock,
  LogIn,
  LogOut,
  Music2
} from 'lucide-react';
import { FALLBACK_REELS, FALLBACK_STORIES } from '../data/mockData';
import VoxaLogo from './VoxaLogo';

export default function PlatformApp({
  onBackToLanding,
  user,
  onOpenAuth,
  onLogout,
  onOpenPixCheckout
}) {
  const [activeReel, setActiveReel] = useState(FALLBACK_REELS[0]);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [muted, setMuted] = useState(true);
  const [likedIds, setLikedIds] = useState({});
  const [activeStory, setActiveStory] = useState(null);

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 flex flex-col">
      {/* Topbar da Plataforma */}
      <header className="sticky top-0 z-30 h-14 px-4 lg:px-8 border-b border-slate-800/80 bg-[#090D16]/95 backdrop-blur flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Landing</span>
          </button>
          <div className="h-4 w-px bg-slate-800" />
          <VoxaLogo dark />
        </div>

        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setCinemaMode(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
              !cinemaMode ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clapperboard className="w-3.5 h-3.5" />
            Feed / Reels
          </button>
          <button
            onClick={() => setCinemaMode(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
              cinemaMode ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Cinema 4K HDR
          </button>
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-300 hidden sm:inline">
                {user.email}
              </span>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              Entrar / Criar Canal
            </button>
          )}
        </div>
      </header>

      {/* Layout Principal em 3 Colunas */}
      <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-6">
        {/* Coluna Esquerda: Seleção de Produções */}
        <aside className="lg:col-span-3 space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1">
            Em Alta no Voxa
          </p>
          {FALLBACK_REELS.map((item) => {
            const isSelected = activeReel.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveReel(item)}
                className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-red-600/60 shadow-lg'
                    : 'bg-[#0D1322]/60 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <img
                    src={item.avatar}
                    alt={item.displayName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-white truncate">
                        {item.displayName}
                      </span>
                      {item.verified && <BadgeCheck className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">{item.category}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{item.title}</p>
              </button>
            );
          })}
        </aside>

        {/* Coluna Central: Player Híbrido (Corte <-> 4K Completo) */}
        <section className="lg:col-span-6 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl">
            <div className={cinemaMode ? 'aspect-video' : 'aspect-[4/5] max-h-[560px] mx-auto'}>
              <video
                key={`${activeReel.id}-${cinemaMode}`}
                src={activeReel.videoUrl}
                poster={activeReel.image}
                autoPlay
                loop
                muted={muted}
                playsInline
                controls={cinemaMode}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlay Superior */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur border border-white/10 text-[10px] font-bold tracking-wider uppercase text-white">
                {cinemaMode
                  ? `4K HDR COMPLETO • SINCRONIZADO EM ${activeReel.timestamp}`
                  : `CORTE • RETOMA EM ${activeReel.timestamp}`}
              </span>

              <button
                onClick={() => setMuted(!muted)}
                className="pointer-events-auto p-2 rounded-full bg-black/70 hover:bg-black text-white cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Botão de Transição Nativa Corte -> Completo */}
            {!cinemaMode && (
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-gradient-to-t from-black/95 via-black/80 to-transparent">
                <p className="text-xs font-semibold text-white mb-2">{activeReel.title}</p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300 truncate">
                    <Music2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span className="truncate">{activeReel.audio}</span>
                  </div>
                  <button
                    onClick={() => setCinemaMode(true)}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition shadow-lg shadow-red-600/30"
                  >
                    <Film className="w-3.5 h-3.5" />
                    Assistir Completo ({activeReel.fullDuration})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Barra de Ações e Capítulos */}
          <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-white">{activeReel.fullVideoTitle}</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Publicado por <strong className="text-slate-200">{activeReel.user}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleLike(activeReel.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                    likedIds[activeReel.id]
                      ? 'bg-red-600/20 border-red-500 text-red-400'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" />
                  {(activeReel.likes + (likedIds[activeReel.id] ? 1 : 0)).toLocaleString('pt-BR')}
                </button>
                <button className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  {activeReel.comments}
                </button>
                <button className="p-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300">
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Capítulos do Vídeo */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Capítulos Sincronizados
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {activeReel.chapters.map((chap, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCinemaMode(true)}
                    className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-left transition cursor-pointer"
                  >
                    <span className="text-[11px] font-mono font-bold text-red-400 block">
                      {chap.time}
                    </span>
                    <span className="text-xs text-slate-300 line-clamp-1">{chap.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Coluna Direita: Status Lateral + Clube de Membros + Vitrine Pix */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Status Laterais */}
          <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Status & Bastidores ao Vivo
            </p>
            <div className="space-y-2.5">
              {FALLBACK_STORIES.map((story) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStory(activeStory?.id === story.id ? null : story)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-900 transition text-left cursor-pointer"
                >
                  <div
                    className={`p-0.5 rounded-full ${
                      story.isLive ? 'bg-gradient-to-tr from-red-600 to-amber-500' : 'bg-slate-700'
                    }`}
                  >
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#0D1322]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{story.name}</span>
                      <span className="text-[10px] text-slate-500">{story.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">{story.caption}</p>
                  </div>
                </button>
              ))}
            </div>

            {activeStory && (
              <div className="mt-2 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                <img
                  src={activeStory.image}
                  alt={activeStory.name}
                  className="w-full h-36 object-cover"
                />
                <p className="p-2.5 text-xs text-slate-300">{activeStory.caption}</p>
              </div>
            )}
          </div>

          {/* Clube de Membros */}
          <div className="p-4 rounded-2xl bg-gradient-to-b from-amber-500/10 to-[#0D1322] border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <Crown className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Clube do Criador</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Acesso a arquivos brutos 4K, presets exclusivos e chat prioritário com{' '}
              <strong>{activeReel.displayName}</strong>.
            </p>
            <button
              onClick={() =>
                onOpenPixCheckout({
                  id: `club-${activeReel.id}`,
                  title: `Assinatura Mensal • Clube ${activeReel.displayName}`,
                  creator: activeReel.user,
                  price: 19.9
                })
              }
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer transition"
            >
              Assinar via Pix • R$ 19,90/mês
            </button>
          </div>

          {/* Vitrine Integrada */}
          <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-slate-200">
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wide">Vitrine do Vídeo</span>
            </div>

            <div className="space-y-2.5">
              {activeReel.products?.map((prod) => (
                <div
                  key={prod.id}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-white">{prod.title}</p>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold shrink-0">
                      {prod.tag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-200">
                      R$ {prod.price.toFixed(2).replace('.', ',')}
                    </span>
                    <button
                      onClick={() =>
                        onOpenPixCheckout({
                          id: prod.id,
                          title: prod.title,
                          creator: activeReel.user,
                          price: prod.price
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer transition"
                    >
                      Comprar Pix
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
