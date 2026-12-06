import { motion } from "motion/react";
import { ArrowUpRight, MapPin, Clock3, MessageCircle } from "lucide-react";
import "./Contact.css";

// Troque pelo WhatsApp real da empresa, com código do país e DDD.
const whatsappNumber = "5586999999999";
const whatsappMessage = encodeURIComponent("Olá! Gostaria de agendar um horário na Black House Barber.");

export default function Contact() {
  return (
    <section className="contact section-padding" id="contato">
      <div className="contact-bg" />
      <div className="container contact-inner">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: .75 }}>
          <p className="eyebrow">SEU PRÓXIMO CORTE COMEÇA AQUI</p>
          <h2>Seu estilo.<br /><span>Seu momento.</span></h2>
          <p className="contact-description">Escolha seu horário e venha viver a experiência Black House.</p>
          <motion.a className="contact-button" href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank" rel="noreferrer" whileHover={{ y: -4 }} whileTap={{ scale: .97 }}>
            <MessageCircle size={18} /> AGENDAR PELO WHATSAPP <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>
        <div className="contact-details">
          <div><MapPin size={19} /><section><h3>ONDE ESTAMOS</h3><p>Endereço demonstrativo — Parnaíba, PI</p></section></div>
          <div><Clock3 size={19} /><section><h3>FUNCIONAMENTO</h3><p>Segunda a sábado, das 9h às 19h</p></section></div>
        </div>
        <p className="demo-warning">Informações, preços, endereço e contato são demonstrativos. Personalize antes de apresentar a um cliente.</p>
      </div>
    </section>
  );
}