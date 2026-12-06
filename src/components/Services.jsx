

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Scissors,
  UserRound,
  Sparkles,
  Blend,
} from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import "./Services.css";

const services = [
  {
    number: "01",
    name: "Corte masculino",
    detail: "Do clássico ao contemporâneo, no seu estilo.",
    price: "R$ 40",
    icon: Scissors,
  },
  {
    number: "02",
    name: "Barba",
    detail: "Contorno preciso e acabamento cuidadoso.",
    price: "R$ 30",
    icon: UserRound,
  },
  {
    number: "03",
    name: "Corte + barba",
    detail: "O cuidado completo para renovar o visual.",
    price: "R$ 60",
    icon: Blend,
  },
  {
    number: "04",
    name: "Sobrancelha",
    detail: "Um detalhe sutil que faz diferença.",
    price: "R$ 15",
    icon: Sparkles,
  },
];

export default function Services() {
  return (
    <section className="services section-padding" id="servicos">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">O QUE FAZEMOS</p>

          <h2 className="section-title">
            Precisão em
            <br />
            <span className="gold-text">cada detalhe.</span>
          </h2>

          <p className="section-description">
            Serviços pensados para valorizar seu estilo, com atenção em cada
            etapa.
          </p>
        </motion.div>

        <div className="service-list">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="service-motion-wrapper"
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.09,
                }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  className="service-row"
                  spotlightColor="#dfb77f"
                  intensity={0.22}
                  spotlightSize={190}
                  softness={0.8}
                  borderGlow={0.7}
                >
                  <span className="service-number">{service.number}</span>

                  <span className="service-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>

                  <div className="service-info">
                    <h3>{service.name}</h3>
                    <p>{service.detail}</p>
                  </div>

                  <strong className="service-price">{service.price}</strong>

                  <a
                    className="service-arrow"
                    href="#contato"
                    aria-label={`Agendar ${service.name}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <p className="price-note">
          * Valores demonstrativos para apresentação do projeto.
        </p>
      </div>
    </section>
  );
}
