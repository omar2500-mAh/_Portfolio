import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Award as AwardIcon } from "lucide-react";
import { useData } from "../context/DataContext";
import SmartImage from "./SmartImage";
import SectionHeading from "./SectionHeading";
import Modal from "./Modal";

const CATS = [
  "Award",
  "Certificate",
  "Workshop",
  "Internship",
  "Competition",
  "Volunteerism",
  "Bootcamp",
  "Olympiad",
  "Summit",
  "Training",
  "Incubation",
];

export default function Awards() {
  const { data } = useData();
  const items = data.awardsCertificates;
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const available = useMemo(() => {
    const present = new Set(items.map((i) => i.category));
    return ["All", ...CATS.filter((c) => present.has(c))];
  }, [items]);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );

  if (!items?.length) return null;

  return (
    <section id="awards" className="relative overflow-hidden bg-cream py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.12),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(15,23,42,0.08),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Honours & Recognition"
          title="Awards & Certificates"
          subtitle="Recognition, training, and competitions that mark the journey."
          light
        />

        {available.length > 2 && (
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {available.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  filter === c
                    ? "bg-navy-900 text-gold shadow-soft-light"
                    : "border border-navy-900/10 bg-white text-navy-900/60 hover:border-gold/40 hover:text-navy-900"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative rounded-3xl p-[1.5px] transition-all hover:-translate-y-2"
              >
                {/* Live animated border */}
                <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(120deg,#d4af37,#0f172a,#facc15,#1e3a8a,#d4af37)] bg-[length:300%_300%] opacity-60 blur-[1px] animate-[gradientMove_6s_ease_infinite] group-hover:opacity-100" />

                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white shadow-soft-light transition-all group-hover:shadow-soft">
                  <button
                    type="button"
                    onClick={() => setActive(item)}
                    aria-label={`View full certificate and details: ${item.title}`}
                    className="absolute inset-0 z-10 cursor-zoom-in rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-gold"
                  />
                  <div className="relative overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      className="aspect-[4/3] w-full"
                      fit="cover"
                      placeholderLabel="Add certificate image"
                    />

                    {/* Moving color shine over image */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-[shine_1.4s_ease]" />

                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(120deg,#0f172a,#1e293b,#d4af37,#0f172a)] bg-[length:250%_250%] px-3 py-1 text-[11px] font-semibold text-white backdrop-blur animate-[gradientMove_5s_ease_infinite]">
                      <AwardIcon className="h-3 w-3 text-gold" />
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-gold-dark">
                      {item.title}
                    </h3>

                    <div className="mt-1.5 flex items-center gap-2 text-sm">
                      <span className="font-medium text-gold-dark">
                        {item.organization}
                      </span>
                      {item.date && (
                        <>
                          <span className="text-navy-900/30">•</span>
                          <span className="text-navy-900/50">{item.date}</span>
                        </>
                      )}
                    </div>

                    {item.description && (
                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-navy-900/60">
                        {item.description}
                      </p>
                    )}

                    <span className="mt-4 text-xs font-semibold text-navy-900/60 group-hover:text-gold-dark">
                      View full certificate &amp; details
                    </span>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-20 mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/15 bg-[linear-gradient(120deg,#ffffff,#f8f1d5,#ffffff)] bg-[length:250%_250%] px-4 py-2.5 text-sm font-semibold text-navy-900 transition-all hover:border-navy-900 hover:bg-navy-900 hover:text-gold animate-[gradientMove_7s_ease_infinite]"
                      >
                        Visit Site
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal open={Boolean(active)} onClose={() => setActive(null)} maxWidth="max-w-5xl">
        {active && (
          <div role="dialog" aria-modal="true" aria-label={active.title}>
            {active.image && (
              <div className="flex w-full items-center justify-center bg-white p-3 sm:p-5">
                <img
                  src={active.image}
                  alt={active.title}
                  decoding="async"
                  className="block h-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-white/70">
                {active.category && <span className="rounded-full bg-white/10 px-3 py-1">{active.category}</span>}
                {active.date && <span>{active.date}</span>}
              </div>
              <h3 className="mb-2 font-display text-2xl font-bold text-white sm:text-3xl">{active.title}</h3>
              {active.organization && <p className="mb-4 font-medium whitespace-pre-line text-gold">{active.organization}</p>}
              {active.description && <p className="whitespace-pre-line leading-7 text-white/75">{active.description}</p>}
              <div className="mt-6 flex flex-wrap gap-3">
                {active.image && (
                  <a href={active.image} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900">
                    Open original image <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {active.link && (
                  <a href={active.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white">
                    Visit Site <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
}
