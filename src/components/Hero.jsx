
import { motion } from "motion/react";
import { ArrowUpRight, MoveDown } from "lucide-react";
import { LiquidButton } from "./ui/liquid-glass-button";
import "./Hero.css";

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <motion.div
        className="hero-photo"
        initial={{ scale: 1.13 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1] }}
      />

      <div className="hero-shade" />
      <div className="hero-grain" />

      <div className="hero-content container">
        <motion.p
          className="eyebrow"
          variants={reveal}
          initial="hidden"
          animate="visible"
        >
          Barbearia • Estilo • Personalidade
        </motion.p>

        <motion.h1
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ ...reveal.visible.transition, delay: 0.12 }}
        >
          BLACK<br />HOUSE<span>.</span>
        </motion.h1>

        <motion.p
          className="hero-copy"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ ...reveal.visible.transition, delay: 0.28 }}
        >
          Mais do que um corte. Uma identidade. Um espaço onde estilo e
          personalidade se encontram.
        </motion.p>

        <motion.div
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ ...reveal.visible.transition, delay: 0.42 }}
        >
          <LiquidButton href="#contato">
            AGENDAR HORÁRIO
            <ArrowUpRight size={16} />
          </LiquidButton>
        </motion.div>
      </div>

      <div className="hero-meta">
        <span>DESDE 2020</span>
        <span>PARNAÍBA — PI</span>
      </div>

      <motion.a
        className="scroll-cue"
        href="#servicos"
        aria-label="Descer para serviços"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <MoveDown size={17} />
      </motion.a>
    </section>
  );
}
