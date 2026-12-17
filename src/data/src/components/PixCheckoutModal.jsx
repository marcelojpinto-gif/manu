import React, { useState } from 'react';
import { X, QrCode, Copy, Check, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';

export default function PixCheckoutModal({ item, onClose, onConfirm }) {
  const [copiedPix, setCopiedPix] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [paid, setPaid] = useState(false);

  if (!item) return null;

  const pixPayload = `00020126580014BR.GOV.BCB.PIX0136voxa-split-${item.id}-20265204000053039865405${item.price.toFixed(
    2
  )}5802BR5915VOXA SOCIAL INC6009SAO PAULO62070503***6304E2CA`;

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixPayload);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleSimulatePayment = () => {
    setConfirming(true);
    setTimeout(() => {
      setConfirming(false);
      setPaid(true);
      if (onConfirm) onConfirm(item);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D1322] border border-slate-700 text-white max-w-md w-full rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#090D16]">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold tracking-wide uppercase text-slate-200">
              Checkout Instantâneo Pix • Split 90/10
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {paid ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Pagamento Confirmado!</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                O repasse líquido de <strong className="text-emerald-400">R$ {(item.price * 0.9).toFixed(2).replace('.', ',')}</strong> já foi creditado diretamente na carteira do criador.
              </p>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer transition"
              >
                Voltar ao Vídeo
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div>
                  <p className="text-[11px] text-slate-400">{item.creator || '@criador.voxa'}</p>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-emerald-400">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center p-5 rounded-xl bg-white text-slate-900">
                <QrCode className="w-36 h-36 text-slate-900 stroke-[1.5]" />
                <span className="mt-2 text-[10px] font-mono font-semibold text-slate-500">
                  ESCANEIE NO APP DO SEU BANCO
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Pix Copia e Cola
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={pixPayload}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-1.5 shrink-0 cursor-pointer transition"
                  >
                    {copiedPix ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedPix ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Liquidação instantânea via Banco Central. 90% vai direto para o criador.</span>
              </div>

              <button
                type="button"
                onClick={handleSimulatePayment}
                disabled={confirming}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
              >
                {confirming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Simular Confirmação de Pagamento Pix'
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
