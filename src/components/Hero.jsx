import { useEffect, useMemo, useRef } from "react";
import { animate, engine, stagger } from "animejs";
import { motion, useScroll, useTransform } from "motion/react";
import introVideo from "../assets/videos/intro.mp4";
import mandapBg from "../assets/images/mandap.png";

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.24]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.72, 0.16]);
  const mandapOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.08, 0.45, 1]);
  const mandapScale = useTransform(scrollYProgress, [0, 1], [1.18, 1.02]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.62, 1], [1, 0.82, 0]);
  const veilBlur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(18px)"]);

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        top: `${12 + ((index * 19) % 70)}%`,
        size: 3 + (index % 5),
        delay: index * 0.08,
      })),
    [],
  );

  useEffect(() => {
    engine.defaults.fps = 60;

    const curtainLeft = animate(".curtain-left", {
      x: ["0%", "-105%"],
      duration: 1800,
      delay: 450,
      ease: "inOutCubic",
    });
    const curtainRight = animate(".curtain-right", {
      x: ["0%", "105%"],
      duration: 1800,
      delay: 450,
      ease: "inOutCubic",
    });
    const title = animate(".hero-title span", {
      opacity: [0, 1],
      y: [32, 0],
      filter: ["blur(12px)", "blur(0px)"],
      duration: 1150,
      delay: stagger(90, { start: 1100 }),
      ease: "outCubic",
    });
    const glow = animate(".royal-glow", {
      opacity: [0.35, 0.85, 0.48],
      scale: [0.92, 1.06, 0.98],
      duration: 4200,
      loop: true,
      alternate: true,
      ease: "inOutSine",
    });
    const particleMotion = animate(".gold-particle", {
      y: ["12px", "-34px"],
      x: ["-10px", "12px"],
      opacity: [0.12, 0.7, 0.08],
      scale: [0.8, 1.35, 0.65],
      duration: stagger([3200, 5600]),
      delay: stagger(120),
      loop: true,
      alternate: true,
      ease: "inOutSine",
    });

    return () => {
      curtainLeft.pause();
      curtainRight.pause();
      title.pause();
      glow.pause();
      particleMotion.pause();
    };
  }, []);

  return (
    <section ref={heroRef} className="relative h-[132vh] w-full overflow-hidden bg-[#210b06]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${mandapBg})`, opacity: mandapOpacity, scale: mandapScale }}
        />

        <motion.video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ scale: videoScale, opacity: videoOpacity, filter: veilBlur }}
        >
          <source src={introVideo} type="video/mp4" />
        </motion.video>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,218,135,0.16),transparent_30%),linear-gradient(90deg,rgba(24,7,3,0.58),transparent_25%,transparent_75%,rgba(24,7,3,0.62)),linear-gradient(180deg,rgba(0,0,0,0.26)_0%,rgba(32,9,4,0.34)_50%,rgba(255,248,238,0.94)_100%)]" />
        <div className="light-leak absolute inset-0 opacity-50 mix-blend-screen" />
        <div className="royal-glow absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8b950]/20 blur-3xl" />

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="gold-particle absolute rounded-full bg-[#F7D77B] shadow-[0_0_14px_rgba(247,215,123,0.75)]"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}

        <div className="curtain-left absolute inset-y-0 left-0 z-30 w-1/2 bg-[linear-gradient(90deg,#3b0709,#7e1118_48%,#2a0507)] shadow-[18px_0_70px_rgba(0,0,0,0.45)]" />
        <div className="curtain-right absolute inset-y-0 right-0 z-30 w-1/2 bg-[linear-gradient(90deg,#2a0507,#7e1118_52%,#3b0709)] shadow-[-18px_0_70px_rgba(0,0,0,0.45)]" />

        <motion.div
          className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center text-white"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <p className="mb-5 text-[10px] uppercase tracking-[0.62em] text-[#F7D77B] md:text-xs">
            A South Indian Wedding Celebration
          </p>

          <h1 className="hero-title text-balance font-serif text-5xl leading-[0.95] tracking-[0.12em] text-[#FFF7E8] drop-shadow-[0_12px_35px_rgba(0,0,0,0.38)] md:text-8xl">
            {"Vijay & Rashmika".split("").map((letter, index) => (
              <span key={`${letter}-${index}`} className="inline-block opacity-0">
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2.1, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-sm uppercase leading-7 tracking-[0.42em] text-[#F5E6CC] md:text-base"
          >
            A celebration written in destiny
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.45, duration: 0.9 }}
            className="absolute bottom-10 flex flex-col items-center"
          >
            <p className="text-xs uppercase tracking-[0.45em]">Scroll</p>
            <div className="mt-3 h-12 w-px overflow-hidden bg-white/25">
              <div className="scroll-line h-1/2 w-full bg-[#F7D77B]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
