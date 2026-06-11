import { ShirtIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

const LINKS = [
  "Política de Devoluciones",
  "Guía de Tallas",
  "Envíos y Tiempos",
  "Autenticidad Garantizada",
  "Contacto",
];

export default function Footer() {
  return (
    <footer style={styles.footer} role="contentinfo">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 8 }}>
        <ShirtIcon size={18} style={{ color: "#c89b3c" }} />
        <p style={styles.footerLogo}>JERSEYING</p>
        <span style={{ ...styles.logoDot, ...styles.footerLogo, fontSize: 13 }}>®</span>
      </div>
      <p style={styles.footerSub}>
        Tu tienda oficial de jerseys de fútbol · México · 2025
      </p>
      <nav style={styles.footerLinks} aria-label="Enlaces del pie de página">
        {LINKS.map((l) => (
          <button key={l} style={{ ...styles.footerLink, background: "none", border: "none" }}>
            {l}
          </button>
        ))}
      </nav>
      <p style={styles.footerCopy}>
        © 2025 Jerseying. Todos los derechos reservados.
        Todos los logotipos y marcas de equipos son propiedad de sus respectivos dueños.
      </p>
    </footer>
  );
}