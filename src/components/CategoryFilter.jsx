import { CATEGORIES } from "../data/categories";
import { styles } from "../styles/styles";

// Flag abbreviations for each league (no emoji)
const LEAGUE_ABBR = {
  "liga-mx":        "MX",
  "premier-league": "ENG",
  "laliga":         "ESP",
  "bundesliga":     "GER",
  "serie-a":        "ITA",
  "ligue-1":        "FRA",
  "mundial-2026":   "WC",
};

export default function CategoryFilter({ active, onChange }) {
  return (
    <div style={styles.catBar} role="navigation" aria-label="Filtrar por liga">
      <div style={styles.catBarInner} role="list">
        <button
          role="listitem"
          style={{ ...styles.catBtn, ...(active === "all" ? styles.catBtnActive : {}) }}
          onClick={() => onChange("all")}
          aria-pressed={active === "all"}
          aria-label="Mostrar todos los jerseys"
        >
          Todos
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="listitem"
            style={{ ...styles.catBtn, ...(active === c.id ? styles.catBtnActive : {}) }}
            onClick={() => onChange(c.id)}
            aria-pressed={active === c.id}
            aria-label={`Filtrar por ${c.label}`}
          >
            <span style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 0.5,
              background: active === c.id ? "rgba(200,155,60,0.2)" : "#1a1a1a",
              border: `1px solid ${active === c.id ? "rgba(200,155,60,0.4)" : "#2a2a2a"}`,
              borderRadius: 3, padding: "1px 5px", color: active === c.id ? "#c89b3c" : "#555",
              marginRight: 4,
            }}>
              {LEAGUE_ABBR[c.id]}
            </span>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}