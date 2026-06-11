/**
 * Breadcrumb — navegación jerárquica contextual
 *
 * Tipo elegido: Breadcrumb de ubicación (Location Breadcrumb)
 * Refleja en todo momento la ruta exacta: Inicio > Liga > Producto
 *
 * ARIA: role="navigation" + aria-label="Ruta de navegación" para accesibilidad.
 * El último nodo tiene aria-current="page" para lectores de pantalla.
 */
import { HomeIcon, ChevronIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

export default function Breadcrumb({ trail, onNavigate }) {
  if (!trail || trail.length <= 1) return null;

  return (
    <nav
      style={styles.breadcrumbWrapper}
      aria-label="Ruta de navegación"
    >
      <ol style={{ ...styles.breadcrumbNav, listStyle: "none" }}>
        {trail.map((item, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={item.id} style={styles.breadcrumbItem}>
              {i > 0 && (
                <ChevronIcon
                  size={12}
                  style={{ ...styles.breadcrumbSep, flexShrink: 0 }}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  style={styles.breadcrumbCurrent}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => onNavigate(item.id)}
                  style={styles.breadcrumbLink}
                  aria-label={`Ir a ${item.label}`}
                >
                  {i === 0 && <HomeIcon size={13} />}
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}