import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import invitationImage from "../assets/images/invitation.png";
import invite2 from "../assets/images/invite2.png";
import invite3 from "../assets/images/invite3.png";
import invite4 from "../assets/images/invite4.png";
import mandapBg from "../assets/images/mandap.png";

const invitationCards = [
  { src: invitationImage, alt: "Wedding Invitation", className: "md:col-span-7 md:row-span-2" },
  { src: invite2, alt: "Wedding Ceremony Details", className: "md:col-span-5" },
  { src: invite3, alt: "Haldi Ceremony", className: "md:col-span-5" },
  { src: invite4, alt: "Mehendi Ceremony", className: "md:col-span-7" },
];

export default function InvitationSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-4%", "5%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.12, 1.04, 1.1]);

  return (
    <motion.section
      ref={sectionRef}
      id="invitation"
      className="story-section relative min-h-screen overflow-hidden px-5 py-24 md:px-6 md:py-28"
      initial={{ opacity: 0, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${mandapBg})`, y: bgY, scale: bgScale }}
      />
      <div className="absolute inset-0 bg-[#FFF8EE]/64 backdrop-blur-[1px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,225,154,0.58),transparent_34%),linear-gradient(180deg,rgba(255,248,238,0.72),rgba(253,239,215,0.78),rgba(255,248,238,0.88))]" />
      <div className="gold-dust pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-[#8B5A2B]">
            VIJAY & RASHMIKA
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#612E0D] sm:text-5xl md:text-7xl">
            The Royal Invitation
          </h2>

          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-[1.5px] w-14 bg-[#D4AF37]" />
            <div className="text-sm text-[#D4AF37]">*</div>
            <div className="h-[1.5px] w-14 bg-[#D4AF37]" />
          </div>
        </motion.div>

        <div className="grid w-full auto-rows-[minmax(260px,auto)] grid-cols-1 gap-6 md:grid-cols-12">
          {invitationCards.map((card, index) => (
            <motion.div
              key={card.alt}
              className={`group relative overflow-hidden rounded-[24px] border border-[#D4AF37]/75 bg-[#FFFDF9]/78 shadow-[0_24px_70px_rgba(87,42,13,0.16)] backdrop-blur-xl ${card.className}`}
              initial={{ opacity: 0, y: 48, scale: 0.96, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent_38%,rgba(62,22,10,0.10))] opacity-70 transition-opacity duration-700 group-hover:opacity-35" />
              <img
                src={card.src}
                alt={card.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full min-h-[260px] w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.035]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
