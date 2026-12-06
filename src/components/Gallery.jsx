
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import "./Gallery.css";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85",
    alt: "Barbeiro trabalhando em um corte",
    label: "O cuidado",
    className: "gallery-tall",
  },
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
    alt: "Detalhe de corte masculino",
    label: "A precisão",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
    alt: "Interior de barbearia",
    label: "O ambiente",
    className: "",
  },
];

export default function Gallery() {
  return (
    <section className="gallery section-padding" id="galeria">
      <div className="container">
        <motion.div
          className="gallery-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="eyebrow">NOSSO TRABALHO</p>
            <h2 className="section-title">
              Estilo que fala
              <br />
              <span className="gold-text">por si.</span>
            </h2>
          </div>

          <p className="section-description">
            Cada detalhe importa. Explore um pouco do universo Black House.
          </p>
        </motion.div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <motion.figure
              className={`gallery-card ${photo.className}`}
              key={photo.label}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
              }}
            >
              <SpotlightCard
                className="gallery-spotlight"
                spotlightColor="#dfb77f"
                intensity={0.2}
                spotlightSize={210}
                softness={0.85}
                borderGlow={0.65}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />

                <div className="gallery-glass" />

                <div className="gallery-caption">
                  <span>{photo.label}</span>
                  <ArrowUpRight size={18} />
                </div>
              </SpotlightCard>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
