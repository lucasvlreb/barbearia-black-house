import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import "./About.css";

const values = ["Atendimento próximo e cuidadoso", "Atenção aos detalhes", "Respeito ao seu estilo"];

export default function About() {
  return (
    <section className="about section-padding" id="sobre">
      <div className="container about-layout">
        <motion.div className="about-image-wrap" initial={{ opacity: 0, x: -45 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: .25 }} transition={{ duration: .8 }}>
          <img src="https://images.unsplash.com/photo-1593702295094-aeaese7e?auto=format&fit=crop&w=1200&q=85"
            alt="Ambiente de barbearia com cadeira e espelho" loading="lazy"
            onError={(event) => { event.currentTarget.src = "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85"; }} />
          <div className="about-stamp"><span>BH</span><small>BLACK HOUSE<br />BARBER</small></div>
        </motion.div>
        <motion.div className="about-copy" initial={{ opacity: 0, x: 45 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: .25 }} transition={{ duration: .8 }}>
          <p className="eyebrow">NOSSA ESSÊNCIA</p>
          <h2 className="section-title">Não é só<br />sobre o <span className="gold-text">corte.</span></h2>
          <p className="about-paragraph">A Black House nasceu da ideia de que cuidar da aparência também é uma forma de expressar personalidade.</p>
          <p className="about-paragraph">Aqui, cada atendimento recebe atenção aos detalhes, respeito ao seu estilo e compromisso com um bom resultado.</p>
          <ul>{values.map((value) => <li key={value}><Check size={16} />{value}</li>)}</ul>
          <a className="about-link" href="#contato">VENHA NOS CONHECER <ArrowUpRight size={16} /></a>
        </motion.div>
      </div>
    </section>
  );
}