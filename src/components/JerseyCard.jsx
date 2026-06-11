import { useState, useCallback } from "react";
import { CartIcon, CheckIcon, ImageIcon } from "../icons/Icons";
import { CATEGORIES } from "../data/categories";
import { styles } from "../styles/styles";

export default function JerseyCard({ jersey, onAdd, onView }) {
  const [hover, setHover]           = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [adding, setAdding]         = useState(false);
  const [imgError, setImgError]     = useState(false);

  const leagueLabel = CATEGORIES.find((c) => c.id === jersey.category)?.label ?? "";

  const handleAdd = useCallback((e) => {
    e.stopPropagation();
    if (!selectedSize || adding) return;
    setAdding(true);
    onAdd(jersey, selectedSize);
    setTimeout(() => setAdding(false), 1400);
  }, [selectedSize, adding, jersey, onAdd]);

  const handleSizeClick = useCallback((e, sz) => {
    e.stopPropagation();
    setSelectedSize((prev) => (prev === sz ? null : sz));
  }, []);

  return (
    <article
      style={{ ...styles.card, ...(hover ? styles.cardHover : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onView(jersey)}
      role="button"
      tabIndex={0}
      aria-label={`Ver ${jersey.name} — MX$${jersey.price.toLocaleString()}`}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onView(jersey); }}
    >
      {/* Image */}
      <div style={styles.cardImageWrap}>
        {!imgError ? (
          <img
            src={jersey.image}
            alt={`Jersey ${jersey.name} ${jersey.subtitle}`}
            style={styles.cardImage}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div style={styles.cardImagePlaceholder}>
            <ImageIcon size={32} />
            <span style={{ fontSize: 10, letterSpacing: 1.5, color: "#333" }}>
              {jersey.name}
            </span>
          </div>
        )}
        {/* Accent bar color del equipo */}
        <div
          style={{
            ...styles.cardAccentBar,
            background: jersey.accent,
            opacity: hover ? 1 : 0.6,
            position: "absolute", bottom: 0, left: 0,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Body */}
      <div style={styles.cardBody}>
        <div style={styles.cardLeague}>{leagueLabel}</div>
        <h3 style={styles.cardName}>{jersey.name}</h3>
        <p  style={styles.cardSub}>{jersey.subtitle}</p>

        {/* Sizes */}
        <div
          style={styles.cardSizes}
          onClick={(e) => e.stopPropagation()}
          role="group"
          aria-label="Seleccionar talla"
        >
          {jersey.sizes.map((sz) => (
            <button
              key={sz}
              style={{ ...styles.sizeBtn, ...(selectedSize === sz ? styles.sizeBtnActive : {}) }}
              onClick={(e) => handleSizeClick(e, sz)}
              aria-pressed={selectedSize === sz}
              aria-label={`Talla ${sz}`}
            >
              {sz}
            </button>
          ))}
        </div>

        {hover && !selectedSize && (
          <p style={styles.sizeHint} role="alert" aria-live="polite">
            Selecciona una talla
          </p>
        )}

        {/* Footer */}
        <div style={styles.cardFooter}>
          <span style={styles.cardPrice} aria-label={`Precio: MX$${jersey.price.toLocaleString()}`}>
            MX${jersey.price.toLocaleString()}
          </span>
          <button
            style={{
              ...styles.addBtn,
              ...(adding       ? styles.addBtnDone  : {}),
              ...(selectedSize ? styles.addBtnReady : {}),
            }}
            onClick={handleAdd}
            aria-label={
              adding
                ? "Agregado al carrito"
                : selectedSize
                ? `Agregar al carrito — talla ${selectedSize}`
                : "Selecciona una talla primero"
            }
            disabled={adding}
          >
            {adding ? <CheckIcon size={14} /> : <CartIcon size={16} />}
          </button>
        </div>
      </div>
    </article>
  );
}