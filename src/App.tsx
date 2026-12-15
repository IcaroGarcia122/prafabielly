import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import {
  BotanicalFlowerArtwork,
  SunflowerIcon,
} from './components/BotanicalIllustrations';

type EnvelopeStage = 'closed' | 'opening' | 'open';

const PARTY_VIDEO_SRC = '/src/assets/videos/festa.mp4';

export default function App() {
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const [videoFailed, setVideoFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = window.setTimeout(
      () => {
        setStage('open');
      },
      shouldReduceMotion ? 60 : 750
    );
    return () => window.clearTimeout(timer);
  }, [stage, shouldReduceMotion]);

  const handleOpenLetter = () => {
    if (stage === 'closed') {
      setStage('opening');
    }
  };

  const handleCloseLetter = () => {
    setStage('closed');
  };

  return (
    <main className="min-h-screen bg-[#0F140E] text-[#F6F2E9] flex items-center justify-center px-5 py-12 sm:py-16 overflow-x-hidden">
      <div className="w-full max-w-[760px] mx-auto">
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.section
              key="envelope-view"
              aria-label="Envelope fechado para Fabielly"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -18, scale: 0.98 }
              }
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[540px]"
            >
              <div className="relative pt-10">
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={
                    stage === 'opening'
                      ? { y: shouldReduceMotion ? 0 : -56, opacity: 1 }
                      : { y: 12, opacity: 0 }
                  }
                  transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto w-[88%] h-36 rounded-t-xl bg-[#1D261A] border border-[#32402E] px-6 pt-5 shadow-lg"
                >
                  <div className="flex items-center gap-2 text-xs text-[#F6C844]">
                    <span>Para Fabielly</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2 w-2/3 rounded bg-[#2C3729]" />
                    <div className="h-2 w-1/2 rounded bg-[#2C3729]" />
                  </div>
                </motion.div>

                <div
                  onClick={handleOpenLetter}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenLetter();
                    }
                  }}
                  aria-label="Abrir carta de Ícaro para Fabielly"
                  className="relative -mt-20 rounded-2xl border border-[#2C3729] bg-[#171E15] overflow-hidden shadow-2xl cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
                >
                  <motion.div
                    initial={false}
                    animate={
                      stage === 'opening'
                        ? {
                            rotateX: shouldReduceMotion ? 0 : 180,
                            opacity: shouldReduceMotion ? 0 : 0.35,
                          }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'top center', perspective: 900 }}
                    className="relative z-20"
                  >
                    <svg
                      viewBox="0 0 540 165"
                      className="w-full h-auto block"
                      aria-hidden="true"
                    >
                      <polygon
                        points="0,0 540,0 270,152"
                        fill="#1D261A"
                        stroke="#2C3729"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={
                      stage === 'opening'
                        ? { scale: 0.75, opacity: 0, y: -18 }
                        : { scale: 1, opacity: 1, y: 0 }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-30 -mt-12 flex justify-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#0F140E] border border-[#F2B705]/60 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <SunflowerIcon className="w-12 h-12" />
                    </div>
                  </motion.div>

                  <div className="px-8 pt-6 pb-10 text-center">
                    <p className="text-xs tracking-wide text-[#B4BCAC]">
                      De Ícaro · Para Fabielly
                    </p>

                    <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#F6F2E9] tracking-tight">
                      Uma carta para você
                    </h1>

                    <p className="mt-3 text-sm text-[#B4BCAC] max-w-sm mx-auto leading-relaxed">
                      Toque no envelope para abrir e ler com calma.
                    </p>

                    <div className="mt-7">
                      <span className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0F140E] bg-[#F2B705] group-hover:bg-[#FFD043] rounded-lg transition-colors whitespace-nowrap">
                        {stage === 'opening' ? 'Abrindo carta...' : 'Abrir carta'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          ) : (
            <motion.article
              key="letter-view"
              aria-label="Carta de Ícaro para Fabielly"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#2C3729] bg-[#171E15] p-6 sm:p-10 md:p-12 shadow-2xl"
            >
              {/* Girassol único no topo da carta */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="flex flex-col items-center text-center pb-8 border-b border-[#2C3729]"
              >
                <BotanicalFlowerArtwork
                  flowerId="girassol"
                  className="w-28 h-32 sm:w-32 sm:h-36"
                />
                <p className="mt-3 text-xs text-[#B4BCAC]">
                  Ícaro &amp; Fabielly
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F6F2E9] tracking-tight">
                  Para você, Fabielly
                </h1>
              </motion.div>

              {/* Vídeo da festa embutido no lugar da foto */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8 mx-auto max-w-[400px] overflow-hidden rounded-xl border border-[#2C3729] bg-[#0F140E]"
              >
                {!videoFailed ? (
                  <video
                    src={PARTY_VIDEO_SRC}
                    controls
                    playsInline
                    autoPlay={!shouldReduceMotion}
                    loop
                    muted
                    onError={() => setVideoFailed(true)}
                    className="w-full max-h-[520px] bg-black object-contain block"
                  />
                ) : (
                  <div className="p-8 text-center">
                    <SunflowerIcon className="w-10 h-10 mx-auto mb-3" />
                    <p className="font-serif text-base text-[#F6F2E9]">
                      Nosso vídeo da festa
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Texto exato da carta */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="mt-8 space-y-4 text-base sm:text-[17px] leading-[1.75] text-[#E4E7DE] max-w-[62ch] mx-auto"
              >
                <p>
                  Como sei que você gosta de coisas feitas a mão, fiz isso daqui, até procurei um
                  papel e uma caneta, mas não achei aqui em casa, sem contar que minha letra é feia
                  e eu não manjo fazer coisinhas tal quanto você.
                </p>
                <p>
                  Então fiz da maneira que eu sei pra poder demonstrar o meu amor por você, coloquei
                  as fotos que tinhamos e o video da gente na festa por que eu gosto muito dele, até
                  por que a maioria ficou pra trás. Só queria expressar oque eu sinto do jeito que
                  sei fazer melhor, por que você merece sempre isso, O MELHOR.
                </p>
                <p>
                  To tentando demonstrar o quanto eu te amo, e quero você por perto, desde que você
                  chegou, chegou não, voltou, minha vida melhorou muito, e eu me sinto muito melhor
                  ao seu lado.
                </p>
                <p>
                  não sei muito oque escrever, gosto de demonstrar pessoalmente, mas sei que você
                  ama esse tipo de coisa e eu amo te presentear como posso minha princesa.
                </p>
                <p className="pt-2 font-serif text-xl sm:text-2xl font-medium text-[#F6C844]">
                  TE AMO MINHA MALUQUINHA.
                </p>

                <div className="pt-6 border-t border-[#2C3729] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-serif italic text-2xl text-[#F6F2E9]">
                    Com amor, Ícaro
                  </p>

                  <button
                    type="button"
                    onClick={handleCloseLetter}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#B4BCAC] hover:text-[#F6F2E9] bg-[#0F140E] hover:bg-[#1F281D] border border-[#2C3729] rounded-lg transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Fechar carta</span>
                  </button>
                </div>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
