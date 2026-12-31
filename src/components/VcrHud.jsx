import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "hero", code: "CH 00", label: "HERO", color: "bg-aqua" },
  { id: "about", code: "CH 01", label: "ABOUT", color: "bg-mint" },
  { id: "projects", code: "CH 02", label: "PROJECTS", color: "bg-sand" },
  {
    id: "certificates",
    code: "CH 03",
    label: "CERTIFICATES",
    color: "bg-lavender",
  },
  { id: "contact", code: "CH 04", label: "CONTACT", color: "bg-coral" },
];

const formatTimecode = (totalSeconds) => {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `SP ${hrs}:${mins}:${secs}`;
};

const VcrHud = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const detectChapter = () => {
      const triggerY = window.innerHeight * 0.4;
      let current = 0;

      for (let i = 1; i < CHAPTERS.length; i++) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    detectChapter();
    window.addEventListener("scroll", detectChapter, { passive: true });
    window.addEventListener("resize", detectChapter, { passive: true });
    return () => {
      window.removeEventListener("scroll", detectChapter);
      window.removeEventListener("resize", detectChapter);
    };
  }, []);

  const jumpToChapter = (id) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 72,
        behavior: "smooth",
      });
    }
  };

  const activeChapter = CHAPTERS[activeIndex];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex items-center justify-between px-4 sm:bottom-4 sm:px-6">
      {/* Bottom-Left: PLAY + Active Chapter */}
      <div className="bg-midnight/90 pointer-events-auto flex items-center gap-2 border border-white/20 px-3 py-1.5 text-[11px] tracking-wider shadow-[3px_3px_0px_#5c33cc] backdrop-blur-sm sm:text-xs">
        <span className="text-mint animate-pulse">▶</span>
        <span className="text-neutral-300">PLAY</span>
        <span className="text-neutral-500">|</span>
        <span className="text-sand">[{activeChapter.code}]</span>
        <span className="text-white">{activeChapter.label}</span>
      </div>

      {/* Bottom-Right: Chapter Squares + Timecode */}
      <div className="bg-midnight/90 pointer-events-auto hidden items-center gap-3 border border-white/20 px-3 py-1.5 text-xs tracking-wider shadow-[3px_3px_0px_#5c33cc] backdrop-blur-sm sm:flex">
        <div className="flex items-center gap-1.5">
          {CHAPTERS.map((chapter, idx) => {
            const isFilled = idx <= activeIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                title={`${chapter.code} · ${chapter.label}`}
                aria-label={`Jump to ${chapter.label}`}
                onClick={() => jumpToChapter(chapter.id)}
                className={`size-2.5 cursor-pointer border border-white/25 transition-transform hover:scale-125 ${
                  isFilled ? chapter.color : "bg-primary"
                }`}
              />
            );
          })}
        </div>
        <span className="text-neutral-500">|</span>
        <span className="text-neutral-300 tabular-nums">
          {formatTimecode(elapsedSeconds)}
        </span>
      </div>
    </div>
  );
};

export default VcrHud;
