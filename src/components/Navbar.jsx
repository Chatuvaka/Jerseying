import { useState, useEffect } from "react";
import { ShirtIcon, CartIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

export default function Navbar({ cartCount, onCartOpen, onHomeClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = document.getElementById("jerseying-root");
    if (!el) return;
    const handleScroll = () => setScrolled(el.scrollTop > 30);
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{ ...styles.navbar, ...(scrolled ? styles.navbarScrolled : {}) }}
      role="banner"
    >
      <button
        onClick={onHomeClick}
        style={styles.logoBtn}
        aria-label="Jerseying — Ir al inicio"
      >
        <ShirtIcon size={18} />
        <span className="jerseying-shimmer" style={styles.logoText}>
          JERSEYING
        </span>
        <span style={styles.logoDot}>®</span>
      </button>

      <div style={styles.navCenter} className="hide-mobile">
        <span style={styles.navTagline}>Jerseys oficiales — México</span>
      </div>

      <div style={styles.navRight}>
        <button
          style={styles.cartBtn}
          onClick={onCartOpen}
          aria-label={`Carrito — ${cartCount} artículo${cartCount !== 1 ? "s" : ""}`}
        >
          <CartIcon size={20} />
          {cartCount > 0 && (
            <span style={styles.cartBadge} aria-hidden="true">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}