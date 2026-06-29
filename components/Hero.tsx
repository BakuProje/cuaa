"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ponytail: letter split into segments; media floats inline like a book */
const letterSegments: Array<{ text: string; media?: { type: "photo" | "video"; src: string }; float?: "left" | "right" }> = [
  {
    text: `Terima kasih karena sudah menjadi bagian dari perjalanan hidupku, terima kasih untuk setiap tawa yang pernah kita bagi, setiap cerita yang pernah kita dengarkan satu sama lain, dan setiap momen yang pernah kita lewati bersama. Mungkin tidak semua hal berjalan sesuai dengan yang kita harapkan, tetapi aku tetap bersyukur karena pernah dipertemukan dengan seseorang seistimewa dirimu.`,
    media: { type: "photo", src: "/1.png" },
    float: "right",
  },
  {
    text: `Saya tahu hidup tidak selalu mudah untuk kita. Ada banyak hal yang mungkin harus kamu hadapi sendiri, ada banyak rasa lelah yang mungkin tidak pernah kita ceritakan kepada siapa pun. Namun, di balik semua itu, kita tetap berdiri dengan kuat, kita tetap berusaha tersenyum, tetap berjuang, dan tetap menjadi pribadi yang luar biasa. Itulah salah satu hal yang selalu membuatku kagum kepada kita.`,
    media: { type: "video", src: "/1.mp4" },
    float: "left",
  },
  {
    text: `Jika suatu hari kamu merasa lelah, istirahatlah sejenak. Tidak apa-apa menangis, tidak apa-apa merasa sedih, dan tidak apa-apa merasa tidak baik-baik saja. Kita tidak harus selalu terlihat kuat di depan semua orang. Tetapi setelah itu, bangkitlah kembali seperti dirita yang selama ini saya kenal. Karena saya percaya, kita memiliki hati yang besar dan keberanian yang luar biasa untuk melewati apa pun yang datang dalam hidupta.`,
    media: { type: "photo", src: "/2.png" },
    float: "right",
  },
  {
    text: `Jangan pernah meragukan dirita sendiri hanya karena keadaan tidak berjalan sesuai keinginanta. Jangan pernah merasa bahwa perjuanganta sia-sia. Setiap langkah yang kita ambil, setiap usaha yang kamu lakukan, dan setiap air mata yang pernah jatuh akan membawa dirita menuju sesuatu yang lebih baik. Mungkin bukan hari ini, mungkin bukan besok, tetapi suatu saat nanti kita akan melihat bahwa semua perjuangan itu memiliki arti.`,
    media: { type: "video", src: "/2.mp4" },
    float: "left",
  },
  {
    text: `Tetaplah menjadi wanita yang baik, yang tulus, yang selalu berusaha memberikan yang terbaik untuk orang-orang di sekitarnya. Tetaplah percaya pada dirita sendiri, dan jangan pernah berhenti berharap. Dunia ini masih memiliki banyak hal indah yang menungguta, dan aku yakin kita akan sampai ke sana dengan cara yang luar biasa.`,
    media: { type: "photo", src: "/3.png" },
    float: "right",
  },
  {
    text: `Mungkin nanti saya tidak bisa selalu ada untuk menemanita seperti dulu. Mungkin ada jarak, waktu, dan keadaan yang membuat semuanya berbeda. Namun satu hal yang tidak akan berubah adalah rasa hormatku, rasa banggaku, dan doa baikku untuk kita. Saya akan selalu berharap agar kita diberikan kesehatan, kebahagiaan, ketenangan hati, dan kemudahan dalam setiap langkah yang kita ambil.`,
    media: { type: "video", src: "/3.mp4" },
    float: "left",
  },
  {
    text: `Terima kasih karena sudah menjadi seseorang yang begitu berarti dalam hidupku. Terima kasih karena sudah mengajarkanku banyak hal tentang kesabaran, ketulusan, dan arti peduli kepada seseorang. Semua kenangan yang pernah ada akan selalu menjadi bagian yang berharga dalam hidupku.`,
    media: { type: "video", src: "/4.mp4" },
    float: "right",
  },
  {
    text: `Dan jika suatu saat nanti kamu merasa sendirian, ingatlah bahwa pernah ada seseorang yang sangat bangga kepada kita, yang selalu percaya bahwa kita bisa melewati apa pun, dan yang selalu mendoakan kebahagiaanmu, meskipun dari jauh.`,
  },
  {
    text: `Tetap semangat, tetap kuat, dan tetap menjadi wanita hebat yang selama ini saya kenal. Karena kita lebih berharga, lebih kuat, dan lebih luar biasa daripada yang kita sadari. Semoga setiap langkahta selalu dipenuhi kebahagiaan, dan semoga Allah selalu menjaga serta melindungi kita di mana pun kita berada.`,
  },
];

// Flatten to get total char count for typing
const fullText = letterSegments.map((s) => s.text).join("\n\n");

function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className="sakura-petal absolute top-[-12%] bg-[#F8C8DC]/75"
          style={
            {
              "--x": `${5 + index * 8}%`,
              "--delay": `${index * 0.95}s`,
              "--duration": `${15 + (index % 4) * 2}s`,
              "--size": `${7 + (index % 3) * 4}px`
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ponytail: SVG-based sakura flowers for envelope decoration */
function SakuraFlower({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} fill="none">
      {[0, 72, 144, 216, 288].map((rot) => (
        <ellipse
          key={rot}
          cx="30"
          cy="14"
          rx="8"
          ry="14"
          fill="#F8C8DC"
          stroke="#EFA9BF"
          strokeWidth="0.5"
          transform={`rotate(${rot} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="5" fill="#FFD6E0" />
      <circle cx="30" cy="30" r="2.5" fill="#E56B7F" opacity="0.6" />
    </svg>
  );
}

function SakuraBud({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 30 30" className={className} style={style} fill="none">
      <ellipse cx="15" cy="18" rx="4" ry="8" fill="#F8C8DC" stroke="#EFA9BF" strokeWidth="0.5" transform="rotate(-15 15 15)" />
      <ellipse cx="15" cy="18" rx="4" ry="8" fill="#FFD6E0" stroke="#EFA9BF" strokeWidth="0.5" transform="rotate(15 15 15)" />
      <circle cx="15" cy="13" r="2" fill="#E56B7F" opacity="0.4" />
    </svg>
  );
}

function FloatingPetal({ style, className }: { style?: CSSProperties; className?: string }) {
  return (
    <svg viewBox="0 0 16 20" className={className} style={style} fill="none">
      <ellipse cx="8" cy="10" rx="6" ry="10" fill="#F8C8DC" opacity="0.7" transform="rotate(-30 8 10)" />
    </svg>
  );
}

/* ponytail: fullscreen media viewer — tap video to show play/pause, auto-hides */
function FullscreenViewer({ media, onClose }: { media: { type: "photo" | "video"; src: string }; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const hideTimer = useRef<number>(0);

  const flashControls = () => {
    setShowControls(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setShowControls(false), 2000);
  };

  const handleVideoClick = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); }
    else { v.pause(); setPaused(true); }
    flashControls();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Close button — top right */}
      <motion.button
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 120 }}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
        aria-label="Tutup"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </motion.button>

      {media.type === "photo" ? (
        <motion.img
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
          src={media.src}
          alt="Kenangan"
          className="max-h-[90vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
        />
      ) : (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
          className="relative"
          onClick={handleVideoClick}
        >
          <video
            ref={videoRef}
            src={media.src}
            autoPlay
            playsInline
            className="max-h-[90vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            onEnded={() => { setPaused(true); flashControls(); }}
          />
          {/* Play/Pause — centered, only visible on tap */}
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm">
              {paused ? (
                <svg viewBox="0 0 24 24" className="h-8 w-8 translate-x-0.5" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
                  <rect x="5" y="4" width="4" height="16" rx="1" />
                  <rect x="15" y="4" width="4" height="16" rx="1" />
                </svg>
              )}
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ponytail: floated media card — sits left or right with text wrapping around, now clickable with spring physics */
function InlineMedia({ media, side, onOpen }: { media: { type: "photo" | "video"; src: string }; side: "left" | "right"; onOpen: () => void }) {
  const floatClass = side === "left" ? "float-left mr-4 mb-2" : "float-right ml-4 mb-2";

  return (
    <motion.span
      onClick={onOpen}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className={`media-card ${floatClass} relative block w-[45%] max-w-[160px] cursor-pointer overflow-hidden rounded-xl border-2 border-[#F8C8DC]/50 bg-white/80 shadow-[0_4px_16px_rgba(229,107,127,0.1)]`}
    >
      {media.type === "photo" ? (
        <img
          src={media.src}
          alt="Kenangan"
          className="block w-full rounded-[10px] object-cover"
          style={{ aspectRatio: "3/4" }}
          loading="eager"
        />
      ) : (
        <video
          src={media.src}
          autoPlay
          loop
          muted
          playsInline
          className="block w-full rounded-[10px] object-cover"
          style={{ aspectRatio: "3/4" }}
        />
      )}
    </motion.span>
  );
}

function LetterPage({ onFinish }: { onFinish: () => void }) {
  const [visible, setVisible] = useState(0);
  const [viewerMedia, setViewerMedia] = useState<{ type: "photo" | "video"; src: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const done = visible >= fullText.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisible((value) => {
        if (value >= fullText.length) {
          window.clearInterval(timer);
          return value;
        }
        return value + 1;
      });
    }, 55);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const panel = scrollRef.current;
    if (panel) {
      panel.scrollTop = panel.scrollHeight;
    }
  }, [visible]);

  // ponytail: render segments with floated media at start of each paragraph
  const renderedContent = () => {
    let charOffset = 0;
    const elements: React.ReactNode[] = [];

    for (let i = 0; i < letterSegments.length; i++) {
      const seg = letterSegments[i];
      const segStart = charOffset;
      const segEnd = charOffset + seg.text.length;
      const separatorLen = i < letterSegments.length - 1 ? 2 : 0;

      if (visible <= segStart) break;

      const sliceEnd = Math.min(visible - segStart, seg.text.length);
      const hasStartedSegment = visible > segStart;

      // Each paragraph is a <p> with optional floated media inside
      elements.push(
        <p key={`p-${i}`} className="letter-paragraph">
          {seg.media && hasStartedSegment && (
            <InlineMedia media={seg.media} side={seg.float || "right"} onOpen={() => setViewerMedia(seg.media!)} />
          )}
          {seg.text.slice(0, sliceEnd)}
          {/* Show caret at end of current segment if still typing */}
          {!done && sliceEnd < seg.text.length && (
            <span className="typing-caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-[#E56B7F]" />
          )}
        </p>
      );

      charOffset = segEnd + separatorLen;
    }

    // Caret at end of last visible complete segment
    if (!done && elements.length > 0) {
      const lastSeg = letterSegments[elements.length - 1];
      const lastSegStart = letterSegments.slice(0, elements.length - 1).reduce((sum, s, idx) => sum + s.text.length + (idx < elements.length - 2 ? 2 : 0), 0);
      if (visible >= lastSegStart + lastSeg.text.length) {
        // Between segments — caret handled in next paragraph
      }
    }

    // Signature
    if (done) {
      elements.push(
        <p key="sig" className="script clear-both text-right text-3xl sm:text-4xl text-[#3F2A2D]/90 mt-6 mb-2 mr-2 sm:mr-6 fade-up">
          By Faiz
        </p>
      );
    }

    return elements;
  };

  return (
    <section className="letter-bg relative h-[100dvh] overflow-hidden px-3 py-4 sm:px-6 sm:py-8">
      <AnimatePresence>
        {viewerMedia && <FullscreenViewer media={viewerMedia} onClose={() => setViewerMedia(null)} />}
      </AnimatePresence>
      <Petals />

      <motion.article
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 15 }}
        className="mx-auto flex h-full max-w-4xl flex-col"
      >
        <div className="letter-paper relative flex min-h-0 flex-1 flex-col px-4 py-6 sm:px-12 sm:py-10 lg:px-16">
          <p className="mb-4 text-center text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#E56B7F] sm:mb-6 sm:text-xs">
            Surat untuk Wonder Womanku
          </p>
          <div
            ref={scrollRef}
            aria-label="Isi surat"
            className="letter-content no-scrollbar mx-auto min-h-0 w-full max-w-3xl flex-1 overflow-y-auto text-justify text-[0.85rem] leading-[1.7] text-[#3F2A2D] sm:text-base sm:leading-[1.8]"
          >
            {renderedContent()}
          </div>
          <button
            type="button"
            onClick={() => (done ? onFinish() : setVisible(fullText.length))}
            className="letter-action group relative mx-auto mt-4 shrink-0 rounded-full border border-[#E56B7F]/40 bg-gradient-to-r from-[#FFF0F3] to-[#FFE5EC] px-6 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#E56B7F] shadow-[0_4px_15px_rgba(229,107,127,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E56B7F]/80 hover:from-[#FFE5EC] hover:to-[#FFC8DD] hover:text-[#7A2E3C] hover:shadow-[0_6px_20px_rgba(229,107,127,0.25)] focus:outline-none focus:ring-2 focus:ring-[#E56B7F]/40 active:scale-[0.98] sm:mt-6 sm:px-8 sm:py-3 sm:text-xs"
          >
            <span>{done ? "Selesai" : "Skip Ketikan"}</span>
            <span className="button-sakura pointer-events-none absolute -right-1 -top-1 h-3.5 w-3.5 bg-[#F8C8DC]" />
            <span className="button-sakura pointer-events-none absolute -left-1.5 -bottom-1.5 h-2.5 w-2.5 bg-[#F8C8DC] opacity-70" />
          </button>
        </div>
      </motion.article>
    </section>
  );
}

export default function Hero() {
  const [view, setView] = useState<"home" | "opening" | "letter">("home");

  useEffect(() => {
    if (view !== "opening") {
      return;
    }

    const timer = window.setTimeout(() => setView("letter"), 1400);

    return () => window.clearTimeout(timer);
  }, [view]);

  const opening = view === "opening";

  return (
    <AnimatePresence mode="wait">
      {view === "letter" ? (
        <motion.div
          key="letter"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="h-full w-full"
        >
          <LetterPage onFinish={() => setView("home")} />
        </motion.div>
      ) : (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="h-full w-full"
        >
          <section className="romantic-bg relative isolate flex h-[100dvh] items-center overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
            <div className="absolute left-[8%] top-24 -z-10 h-44 w-44 rounded-full bg-[#F8C8DC]/40 blur-3xl" />
            <div className="absolute bottom-[10%] right-[12%] -z-10 h-64 w-64 rounded-full bg-[#D4A373]/24 blur-3xl" />
            <Petals />

            <div className="mx-auto grid grid-cols-1 w-full max-w-2xl items-center gap-8 text-center justify-center">
              <div className="text-center">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 90 }}
                  className="mb-4 inline-flex rounded-full border border-[#F8C8DC]/70 bg-white/55 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#E56B7F] shadow-[0_14px_45px_rgba(229,107,127,0.12)]"
                >
                  Surat kecil dari hati
                </motion.p>

                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 90 }}
                  className="text-balance text-[clamp(3.1rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.055em] text-[#3F2A2D]"
                >
                  <span className="font-serif">Wonder</span>{" "}
                  <span className="script inline-block translate-y-1 text-[0.7em] font-normal tracking-normal text-[#E56B7F] sm:translate-y-2">
                    Womanku
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 90 }}
                  className="mx-auto mt-7 max-w-xl text-pretty text-base leading-8 text-[#7A5C61] sm:text-lg"
                >
                  Terima kasih karena telah menjadi bagian terindah dalam hidupku. Kamu adalah alasan di
                  balik setiap senyum dan semangatku.
                </motion.p>
              </div>

              <motion.button
                type="button"
                onClick={() => setView("opening")}
                disabled={opening}
                aria-label="Buka surat"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 90 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.985 }}
                className={`group envelope-trigger relative mx-auto block w-full max-w-[22rem] justify-self-center cursor-pointer bg-transparent p-0 text-center outline-none ${
                  opening ? "is-opening pointer-events-none" : ""
                }`}
              >
                {/* The Envelope Container - realistic proportions */}
                <div className="envelope-body relative mx-auto aspect-[1.5/1] w-full overflow-visible">

                  {/* ===== MIDDLE LAYER: Letter paper (slides up when opening) ===== */}
                  <div className="envelope-paper absolute left-[15%] right-[15%] top-[18%] h-[68%] rounded-lg bg-white shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-[2] overflow-hidden">
                    {/* Inner border */}
                    <div className="absolute inset-2 rounded border border-dashed border-[#F8C8DC]/40 bg-[#FFFDFE]" />
                    {/* Sakura decorations on the letter */}
                    <SakuraFlower className="absolute -bottom-2 -left-2 h-14 w-14 opacity-60 rotate-12" />
                    <SakuraFlower className="absolute -bottom-1 left-10 h-10 w-10 opacity-40 -rotate-6" />
                    <SakuraBud className="absolute bottom-3 left-20 h-6 w-6 opacity-50 rotate-45" />
                    <SakuraFlower className="absolute -bottom-2 -right-2 h-12 w-12 opacity-50 -rotate-12" />
                    <SakuraBud className="absolute bottom-6 right-12 h-5 w-5 opacity-40 rotate-20" />
                    {/* Floating petals on paper */}
                    <FloatingPetal className="absolute top-8 right-6 h-4 w-3 opacity-40 rotate-45 petal-drift" />
                    <FloatingPetal className="absolute top-16 left-8 h-3 w-2.5 opacity-30 -rotate-20 petal-drift-2" />
                    <FloatingPetal className="absolute bottom-16 right-16 h-3.5 w-3 opacity-35 rotate-60 petal-drift" />
                    {/* Label text */}
                    <div className="relative z-10 flex h-full flex-col items-center justify-center gap-1">
                      <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#7A5C61]">
                        For My Wonder
                      </span>
                      <span className="text-[0.5rem] uppercase tracking-widest text-[#E56B7F]/80">
                        Woman
                      </span>
                    </div>
                  </div>

                  {/* ===== FRONT LAYER: Envelope cover image ===== */}
                  <img
                    src="/desain sampul.png"
                    alt="Sampul Amplop"
                    className="absolute inset-0 h-full w-full object-contain z-[3] select-none pointer-events-none"
                  />

                  {/* ===== SAKURA decorations around the envelope ===== */}
                  <FloatingPetal className="absolute -top-3 -right-4 h-5 w-4 opacity-50 rotate-[70deg] petal-drift z-[6]" />
                  <FloatingPetal className="absolute -bottom-4 -left-3 h-4 w-3 opacity-40 rotate-[120deg] petal-drift-2 z-[6]" />
                  <FloatingPetal className="absolute top-1/3 -right-5 h-3.5 w-3 opacity-35 rotate-[200deg] petal-drift z-[6]" />
                </div>

                <span className="open-letter-label mt-5 block text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#E56B7F]">
                  Sentuh untuk membuka surat
                </span>
              </motion.button>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
