import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { motion, useScroll, useTransform } from "motion/react";

import Hero from "./components/Hero";
import InvitationSection from "./components/InvitationSection";
import LoveStorySection from "./components/LoveStorySection";
import PhotoGallerySection from "./components/PhotoGallerySection";
import mandapBg from "./assets/images/mandap.png";

import { FaHeart, FaMapMarkerAlt, FaUpload, FaRing } from "react-icons/fa";

function NavigationCards({ openInvitation, openLoveStory, openPhotoGallery }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.06, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const hazeOpacity = useTransform(scrollYProgress, [0, 0.18, 1], [0.92, 0.58, 0.76]);

  const cards = [
    {
      title: "The Royal Invitation",
      description: "Witness our sacred celebration",
      icon: <FaRing size={16} />,
      action: openInvitation,
    },
    {
      title: "How Destiny Found Us",
      description: "A journey written in stars",
      icon: <FaHeart size={16} />,
      action: openLoveStory,
    },
    {
      title: "Where Hearts Gather",
      description: "Find your way to us",
      icon: <FaMapMarkerAlt size={16} />,
      href: "https://maps.app.goo.gl/aZQSSk12bejAuGZi7",
      target: "_blank",
    },
    {
      title: "Captured With Love",
      description: "Moments treasured forever",
      icon: <FaUpload size={16} />,
      action: openPhotoGallery,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.18 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 42, scale: 0.96, filter: "blur(12px)" },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      className="story-section relative min-h-screen overflow-hidden px-5 py-24 md:px-6 md:py-28"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${mandapBg})`, scale: bgScale, y: bgY }}
      />
      <motion.div
        className="absolute inset-0 bg-[#FFF8EE]/55 backdrop-blur-[1px]"
        style={{ opacity: hazeOpacity }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(255,232,165,0.65),transparent_32%),linear-gradient(180deg,rgba(255,248,238,0.84)_0%,rgba(255,248,238,0.72)_62%,rgba(92,32,20,0.12)_100%)]" />
      <div className="gold-dust pointer-events-none absolute inset-0 opacity-60" />

      <motion.div variants={cardVariants} className="relative z-10 mb-14 text-center">
        <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.55em] text-[#7B3A14]">
          VIJAY & RASHMIKA
        </p>

        <h2 className="text-balance font-serif text-4xl leading-none text-[#612E0D] sm:text-5xl md:text-[82px]">
          Our Wedding Journey
        </h2>

        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="h-[1.5px] w-16 bg-[#CDA434]" />
          <div className="text-lg text-[#CDA434]">*</div>
          <div className="h-[1.5px] w-16 bg-[#CDA434]" />
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="relative z-10 mx-auto grid max-w-6xl auto-rows-[minmax(230px,auto)] grid-cols-1 gap-5 md:grid-cols-6 md:gap-6"
      >
        {cards.map((card, index) => {
          const bentoSpan =
            index === 0
              ? "md:col-span-4 md:row-span-2"
              : index === 1
                ? "md:col-span-2"
                : index === 2
                  ? "md:col-span-3"
                  : "md:col-span-3";

          const cardContent = (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,239,183,0.55),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.9),rgba(255,248,238,0.58))]" />
              <div className="absolute -inset-px bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.45),transparent_58%)] opacity-0 blur-xl transition-opacity duration-700 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-[6px] rounded-[18px] border border-[#E7C768]/35" />
              <div className="absolute left-0 top-0 h-7 w-7 rounded-tl-[18px] border-l-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute right-0 top-0 h-7 w-7 rounded-tr-[18px] border-r-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 left-0 h-7 w-7 rounded-bl-[18px] border-b-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 right-0 h-7 w-7 rounded-br-[18px] border-b-2 border-r-2 border-[#D4AF37]" />
              <div className="absolute bottom-2 right-4 rotate-12 text-5xl text-[#D4AF37]/45">*</div>

              <motion.div
                whileHover={{ rotate: 6, scale: 1.08 }}
                className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#F6D87A] bg-gradient-to-br from-[#D21F2B] via-[#B81622] to-[#8E1018] text-white shadow-[0_5px_18px_rgba(183,24,34,0.24)]"
              >
                {card.icon}
              </motion.div>

              <div className="relative z-10 mb-5 mt-4 flex items-center gap-2">
                <div className="h-[1.5px] w-10 bg-[#D4AF37]" />
                <div className="text-[10px] text-[#D4AF37]">*</div>
                <div className="h-[1.5px] w-10 bg-[#D4AF37]" />
              </div>

              <h3 className="relative z-10 font-serif text-[26px] leading-tight text-[#612E0D] md:text-[34px]">
                {card.title}
              </h3>

              <p className="relative z-10 mt-4 text-[9px] font-medium uppercase leading-6 tracking-[0.32em] text-[#B88920]">
                {card.description}
              </p>
            </>
          );

          const sharedClassName = `group relative min-h-[230px] overflow-hidden rounded-[22px] border border-[#D4AF37]/70 px-8 py-7 text-left shadow-[0_22px_55px_rgba(96,46,13,0.10)] backdrop-blur-xl ${bentoSpan}`;

          return card.href ? (
            <motion.a
              key={card.title}
              href={card.href}
              target={card.target}
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className={sharedClassName}
            >
              {cardContent}
            </motion.a>
          ) : (
            <motion.button
              key={card.title}
              onClick={card.action}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className={sharedClassName}
            >
              {cardContent}
            </motion.button>
          );
        })}
      </motion.div>
    </motion.section>
  );
}

export default function App() {
  const [showInvitation, setShowInvitation] = useState(false);
  const [showLoveStory, setShowLoveStory] = useState(false);
  const [showPhotoGallery, setShowPhotoGallery] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.45,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.2,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const revealAndScroll = (id, setVisible) => {
    setVisible(true);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <div className="relative overflow-hidden bg-[#fff8ee] text-[#2B1B17]">
      <div className="film-grain pointer-events-none fixed inset-0 z-50 opacity-[0.06] mix-blend-soft-light" />

      <Hero />

      <NavigationCards
        openInvitation={() => revealAndScroll("invitation", setShowInvitation)}
        openLoveStory={() => revealAndScroll("lovestory", setShowLoveStory)}
        openPhotoGallery={() => revealAndScroll("photogallery", setShowPhotoGallery)}
      />

      {showInvitation && <InvitationSection />}
      {showLoveStory && <LoveStorySection />}
      {showPhotoGallery && <PhotoGallerySection />}
    </div>
  );
}
