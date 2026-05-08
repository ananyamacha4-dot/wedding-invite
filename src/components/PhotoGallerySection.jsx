import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { FaTrash, FaPlus } from "react-icons/fa";
import mandapBg from "../assets/images/mandap.png";

export default function PhotoGallerySection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-4%", "5%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.1]);

  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem("weddingPhotos");
    return saved ? JSON.parse(saved) : [];
  });
  const [previewIndex, setPreviewIndex] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    localStorage.setItem("weddingPhotos", JSON.stringify(photos));
  }, [photos]);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        setPhotos((prev) => [...prev, readerEvent.target.result]);
      };
      reader.readAsDataURL(file);
    });
    event.target.value = "";
  };

  const deletePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, photoIndex) => photoIndex !== index));
    if (previewIndex >= photos.length - 1 && previewIndex > 0) {
      setPreviewIndex(previewIndex - 1);
    }
  };

  const nextPhoto = () => setPreviewIndex((prev) => (prev + 1) % photos.length);
  const prevPhoto = () => setPreviewIndex((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <motion.section
      ref={sectionRef}
      id="photogallery"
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
      <div className="absolute inset-0 bg-[#FFF8EE]/62 backdrop-blur-[1px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(255,218,143,0.5),transparent_30%),linear-gradient(180deg,rgba(255,248,238,0.74),rgba(252,235,211,0.84))]" />
      <div className="gold-dust pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.55em] text-[#7B3A14]">
            Our Memories
          </p>
          <h2 className="font-serif text-4xl leading-none text-[#612E0D] sm:text-5xl md:text-[82px]">
            Captured With Love
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-[1.5px] w-16 bg-[#CDA434]" />
            <div className="text-lg text-[#CDA434]">*</div>
            <div className="h-[1.5px] w-16 bg-[#CDA434]" />
          </div>
        </motion.div>

        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <label className="relative block">
            <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              className="group cursor-pointer overflow-hidden rounded-[22px] border border-[#D4AF37]/75 bg-[#FFFDF9]/80 px-8 py-12 text-center shadow-[0_24px_70px_rgba(87,42,13,0.14)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,222,141,0.5),transparent_45%)] opacity-70 transition group-hover:opacity-100" />
              <div className="relative z-10 mb-4 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#F6D87A] bg-gradient-to-br from-[#D21F2B] via-[#B81622] to-[#8E1018] text-white shadow-[0_5px_18px_rgba(183,24,34,0.24)]">
                  <FaPlus size={24} />
                </div>
              </div>
              <p className="relative z-10 mb-2 font-serif text-2xl text-[#612E0D]">Add Your Memories</p>
              <p className="relative z-10 text-[9px] uppercase tracking-[0.32em] text-[#B88920]">
                Click here or drag images to upload
              </p>
            </motion.div>
          </label>
        </motion.div>

        {photos.length > 0 ? (
          <>
            <motion.div
              className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
            >
              {photos.map((photo, index) => (
                <motion.div
                  key={`${photo.slice(0, 24)}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                    show: { opacity: 1, y: 0, filter: "blur(0px)" },
                  }}
                  whileHover={{ y: -6, scale: 1.035 }}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#D4AF37]/75 shadow-[0_18px_45px_rgba(87,42,13,0.16)]"
                >
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    loading="lazy"
                    className="h-44 w-full object-cover transition duration-700 group-hover:scale-110"
                    onClick={() => {
                      setPreviewIndex(index);
                      setShowPreview(true);
                    }}
                  />
                  <button
                    onClick={() => deletePhoto(index)}
                    className="absolute right-2 top-2 rounded-full bg-[#8E1018] p-2 text-white opacity-0 shadow-lg transition duration-300 hover:bg-[#B81622] group-hover:opacity-100"
                    aria-label="Delete photo"
                  >
                    <FaTrash size={12} />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-center text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {index + 1} / {photos.length}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <p className="text-center font-serif text-lg text-[#B88920]">
              {photos.length} {photos.length === 1 ? "Memory" : "Memories"} Treasured
            </p>

            <AnimatePresence>
              {showPreview && (
                <motion.div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
                  onClick={() => setShowPreview(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="w-full max-w-2xl overflow-hidden rounded-2xl bg-[#FFFDF9] shadow-2xl"
                    onClick={(event) => event.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.92, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  >
                    <div className="relative">
                      <img src={photos[previewIndex]} alt={`Preview ${previewIndex + 1}`} className="h-96 w-full object-cover" />
                      <div className="absolute right-4 top-4 rounded-full bg-black/50 px-4 py-2 font-serif text-sm text-white">
                        {previewIndex + 1} / {photos.length}
                      </div>
                    </div>

                    <div className="p-6 text-center">
                      <div className="mb-4 flex justify-center gap-4">
                        <button onClick={prevPhoto} className="rounded-lg bg-[#8E1018] px-6 py-2 font-serif text-white transition-colors hover:bg-[#B81622]">
                          Previous
                        </button>
                        <button onClick={nextPhoto} className="rounded-lg bg-[#8E1018] px-6 py-2 font-serif text-white transition-colors hover:bg-[#B81622]">
                          Next
                        </button>
                      </div>
                      <button onClick={() => deletePhoto(previewIndex)} className="rounded-lg bg-[#6E4B2A] px-6 py-2 font-serif text-white transition-colors hover:bg-[#5A3D22]">
                        Delete Photo
                      </button>
                      <button onClick={() => setShowPreview(false)} className="mt-4 block w-full rounded-lg bg-[#612E0D] px-6 py-2 font-serif text-white transition-colors hover:bg-[#7B3A14]">
                        Close
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <motion.div
            className="py-12 text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-serif text-xl text-[#7B3A14]">No memories uploaded yet. Click above to add your first moment.</p>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
