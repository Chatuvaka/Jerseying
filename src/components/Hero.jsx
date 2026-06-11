import { ShirtIcon, ChevronIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

const STATS = [
  { num: "7", label: "Ligas" },
  { num: "60+", label: "Equipos" },
  { num: "100%", label: "Oficial" },
  { num: "24h", label: "Envío" },
];

export default function Hero({ onShop }) {
  return (
    <section style={styles.hero} aria-label="Presentación Jerseying">
      <div style={styles.heroGrid} aria-hidden="true" />
      <div style={styles.heroAccentLine} aria-hidden="true" />

      <div style={styles.heroContent}>
        {/* Pill */}
        <div style={styles.heroPill} aria-hidden="true">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c89b3c", display: "inline-block" }} />
          Temporada 2025 — 2026
        </div>

        {/* Título */}
        <h1 style={styles.heroTitle}>
          VISTE A TU <span style={styles.heroTitleAccent}>EQUIPO</span>
        </h1>

        <div style={styles.heroDivider} aria-hidden="true" />

        {/* Descripción */}
        <p style={styles.heroDescription}>
          <strong style={styles.heroDescStrong}>Jerseying</strong> es tu destino para jerseys
          oficiales de las mejores ligas del mundo. Contamos con la colección más completa de México —
          desde la <strong style={styles.heroDescStrong}>Liga MX</strong> hasta el{" "}
          <strong style={styles.heroDescStrong}>Mundial 2026</strong>, pasando por Premier League,
          LaLiga, Bundesliga, Serie A y Ligue 1.
        </p>
        <p style={{ ...styles.heroDescription, marginBottom: 0 }}>
          Todos nuestros jerseys son{" "}
          <strong style={styles.heroDescStrong}>productos oficiales</strong> con garantía de
          autenticidad, envío express a todo México y atención personalizada.
        </p>

        {/* CTAs */}
        <div style={{ ...styles.heroActions, marginTop: 32 }}>
          <button
            style={styles.heroCta}
            onClick={onShop}
            aria-label="Ver catálogo completo de jerseys"
          >
            Ver catálogo completo
            <ChevronIcon size={18} />
          </button>
          <button
            style={styles.heroCtaSecondary}
            onClick={onShop}
            aria-label="Ver jerseys del Mundial 2026"
          >
            Mundial 2026
          </button>
        </div>

        {/* Stats */}
        <div style={styles.heroStats} role="list" aria-label="Datos de Jerseying">
          {STATS.map((s, i) => (
            <span key={s.label} style={{ display: "contents" }}>
              {i > 0 && <span style={styles.heroStatDivider} aria-hidden="true" />}
              <div style={styles.heroStat} role="listitem">
                <span style={styles.heroStatNum}>{s.num}</span>
                <span style={styles.heroStatLabel}>{s.label}</span>
              </div>
            </span>
          ))}
        </div>
      </div>

      {/* Visual derecho */}
      <div style={styles.heroVisual} aria-hidden="true">
        <div style={{
          width: "clamp(200px, 28vw, 380px)",
          aspectRatio: "1",
          background: "rgba(200,155,60,0.04)",
          border: "1px solid rgba(200,155,60,0.1)",
          borderRadius: 20,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: 16, padding: 24,
        }}>
          <ShirtIcon size={80} style={{ color: "#1e1e1e", strokeWidth: 0.8 }} />
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, letterSpacing: 3, color: "#1e1e1e", lineHeight: 1 }}>
              TU JERSEY
            </p>
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, letterSpacing: 3, color: "#222", lineHeight: 1 }}>
              AQUÍ
            </p>
          </div>
          <p style={{ fontSize: 10, color: "#1e1e1e", letterSpacing: 2, textTransform: "uppercase" }}>
            Agrega tu imagen
          </p>
        </div>
      </div>
    </section>
  );
}