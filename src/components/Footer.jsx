import { ArrowUpRight } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a className="brand footer-brand" href="#inicio">BLACK<span>HOUSE</span><i>.</i></a>
        <p>Estilo, personalidade e cuidado em cada detalhe.</p>
        <a className="back-top" href="#inicio">VOLTAR AO TOPO <ArrowUpRight size={14} /></a>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 BLACK HOUSE BARBER</span>
        <span>PROJETO DEMONSTRATIVO DE PORTFÓLIO</span>
      </div>
    </footer>
  );
}