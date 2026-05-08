import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import loveStoryCover from "../assets/images/lovestory-cover.png";
import mandapBg from "../assets/images/mandap.png";

export default function LoveStorySection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.96, 1.04, 1]);

  return (
    <motion.section
      ref={sectionRef}
      id="lovestory"
      className="story-section relative min-h-screen overflow-hidden px-5 py-24 md:px-6 md:py-28"
      initial={{ opacity: 0, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${mandapBg})`, y: bgY, scale: 1.1 }}
      />
      <div className="absolute inset-0 bg-[#FFF8EE]/66 backdrop-blur-[1px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(128,20,28,0.14),transparent_28%),radial-gradient(circle_at_80%_8%,rgba(255,221,142,0.55),transparent_30%),linear-gradient(180deg,rgba(255,248,238,0.72),rgba(255,243,223,0.86))]" />
      <div className="gold-dust pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -34, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.45em] text-[#8B5A2B]">
            VIJAY & RASHMIKA
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#612E0D] md:text-6xl">
            How Destiny Found Us
          </h2>

          <div className="mt-5 flex items-center justify-center gap-3 md:justify-start">
            <div className="h-[1.5px] w-12 bg-[#D4AF37]" />
            <div className="text-xs text-[#D4AF37]">*</div>
            <div className="h-[1.5px] w-12 bg-[#D4AF37]" />
          </div>

          <motion.div
            className="mt-9 rounded-[24px] border border-[#D4AF37]/70 bg-[#FFFDF8]/78 p-7 text-center shadow-[0_24px_70px_rgba(87,42,13,0.14)] backdrop-blur-xl md:text-left"
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.16, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#8B5A2B]">
              Their story begins
            </p>
            <h3 className="mb-5 font-serif text-3xl text-[#612E0D] md:text-4xl">
              Two Souls. One Destiny.
            </h3>
            <p className="text-base leading-8 text-[#6E4B2A]">
              From unexpected encounters to timeless moments, their journey unfolded like poetry written by fate.
              Every step ahead carries the warmth of family, tradition, and a promise made with a full heart.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-[26px] border border-[#D4AF37]/75 bg-white/80 shadow-[0_30px_90px_rgba(87,42,13,0.18)]"
          style={{ y: imageY, scale: imageScale }}
          initial={{ opacity: 0, x: 38, clipPath: "inset(10% 10% 10% 10% round 26px)" }}
          whileInView={{ opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0% round 26px)" }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),transparent_44%,rgba(61,19,8,0.16))]" />
          <img src={loveStoryCover} alt="Love Story" loading="lazy" className="w-full object-cover" />
        </motion.div>
      </div>
    </motion.section>
  );
}
