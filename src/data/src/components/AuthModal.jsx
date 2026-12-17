import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient';
import VoxaLogo from './VoxaLogo';

export default function AuthModal({ onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [handle, setHandle] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) {
      setErrorMsg('Banco de dados não configurado nas variáveis de ambiente.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      if (mode === 'signup') {
        const cleanHandle = handle.trim().startsWith('@')
          ? handle.trim().toLowerCase()
          : `@${handle.trim().toLowerCase()}`;

        if (cleanHandle.length < 3) {
          throw new Error('Escolha um @usuário com pelo menos 2 caracteres.');
        }

        const { data: authData, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password
        });

        if (signUpError) throw signUpError;

        if (authData?.user) {
          const { error: profileError } = await supabase.from('profiles').insert({
            id: authData.user.id,
            handle: cleanHandle,
            display_name: displayName.trim() || cleanHandle.replace('@', ''),
            is_verified: true
          });

          if (profileError) {
            if (profileError.code === '23505') {
              throw new Error('Este @usuário já está em uso. Escolha outro identificador.');
            }
            throw profileError;
          }

          onAuthSuccess();
          onClose();
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });
        if (signInError) throw signInError;
        onAuthSuccess();
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Erro na autenticação. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D1322] border border-slate-700 text-white max-w-md w-full rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#090D16]">
          <VoxaLogo dark />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                mode === 'signup' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Criar Canal
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                mode === 'login' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Entrar na Conta
            </button>
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Nome de Exibição / Estúdio
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Ex: Estúdio Horizonte"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  @arroba exclusivo na plataforma
                </label>
                <input
                  type="text"
                  required
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@seucanal"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@dominio.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Senha (mínimo 6 caracteres)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-xs text-red-300">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : mode === 'signup' ? (
              'Criar Conta e Reservar @arroba'
            ) : (
              'Acessar Meu Canal'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
