import { useState, useEffect, useCallback } from "react";
import { CloseIcon, LockIcon, TruckIcon, CheckIcon, ImageIcon } from "../icons/Icons";
import { CATEGORIES } from "../data/categories";
import { styles } from "../styles/styles";

const PAYMENT_METHODS = ["VISA", "Mastercard", "OXXO Pay", "MercadoPago", "SPEI"];

export default function ProductModal({ jersey, onClose, onAdd }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty]     = useState(1);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Cerrar con ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Bloquear scroll del body mientras el modal está abierto
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!jersey) return null;

  const leagueLabel = CATEGORIES.find((c) => c.id === jersey.category)?.label ?? "";

  const handleAdd = useCallback(() => {
    if (!selectedSize) return;
    setAdded(true);
    onAdd(jersey, selectedSize, qty);
    setTimeout(() => setAdded(false), 2000);
  }, [selectedSize, qty, jersey, onAdd]);

  const changeQty = (delta) => setQty((q) => Math.max(1, Math.min(10, q + delta)));

  return (
    <div
      style={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle — ${jersey.name}`}
    >
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          style={styles.modalCloseBtn}
          onClick={onClose}
          aria-label="Cerrar"
        >
          <CloseIcon size={18} />
        </button>

        {/* ── Col izquierda ── */}
        <div style={styles.modalImageCol}>
          <div style={styles.modalImageWrap}>
            {!imgError ? (
              <img
                src={jersey.image}
                alt={`Jersey oficial ${jersey.name}`}
                style={styles.modalImage}
                onError={() => setImgError(true)}
              />
            ) : (
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: 10, color: "#2a2a2a", padding: 24,
                width: "100%", height: "100%",
              }}>
                <ImageIcon size={48} />
                <span style={{ fontSize: 11, color: "#333", letterSpacing: 1 }}>
                  Imagen pendiente
                </span>
              </div>
            )}
          </div>

          {/* Features */}
          <div style={styles.modalFeatures}>
            {jersey.features?.map((f) => (
              <div key={f} style={styles.modalFeatureRow}>
                <span style={styles.modalFeatureDot} aria-hidden="true" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* ── Col derecha ── */}
        <div style={styles.modalInfoCol}>
          <p style={styles.modalLeague}>{leagueLabel}</p>
          <h2 style={styles.modalTitle}>{jersey.name}</h2>
          <p  style={styles.modalSubtitle}>{jersey.subtitle}</p>

          <p style={styles.modalDesc}>{jersey.description}</p>

          <p style={styles.modalPrice} aria-label={`Precio: MX$${jersey.price.toLocaleString()}`}>
            MX${jersey.price.toLocaleString()}
          </p>

          {/* Tallas */}
          <div>
            <p style={styles.modalLabel}>Talla</p>
            <div style={styles.modalSizes} role="group" aria-label="Seleccionar talla">
              {jersey.sizes.map((sz) => (
                <button
                  key={sz}
                  style={{ ...styles.modalSizeBtn, ...(selectedSize === sz ? styles.modalSizeBtnActive : {}) }}
                  onClick={() => setSelectedSize((prev) => prev === sz ? null : sz)}
                  aria-pressed={selectedSize === sz}
                  aria-label={`Talla ${sz}`}
                >
                  {sz}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p style={styles.modalSizeHint} role="alert" aria-live="polite">
                Selecciona una talla para continuar
              </p>
            )}
          </div>

          {/* Cantidad */}
          <div>
            <p style={styles.modalLabel}>Cantidad</p>
            <div style={styles.qtyRow}>
              <button
                style={styles.qtyBtn}
                onClick={() => changeQty(-1)}
                disabled={qty <= 1}
                aria-label="Disminuir cantidad"
              >−</button>
              <span style={styles.qtyNum} aria-live="polite">{qty}</span>
              <button
                style={styles.qtyBtn}
                onClick={() => changeQty(1)}
                disabled={qty >= 10}
                aria-label="Aumentar cantidad"
              >+</button>
            </div>
          </div>

          {/* Botón agregar */}
          <button
            style={{
              ...styles.modalAddBtn,
              ...(added        ? styles.modalAddBtnDone     : {}),
              ...(!selectedSize ? styles.modalAddBtnDisabled : {}),
            }}
            onClick={handleAdd}
            disabled={!selectedSize}
            aria-label={selectedSize ? `Agregar ${qty} al carrito` : "Selecciona una talla primero"}
          >
            {added ? (
              <><CheckIcon size={16} /> Agregado al carrito</>
            ) : (
              "Agregar al carrito"
            )}
          </button>

          {/* Métodos de pago */}
          <div style={styles.paymentRow}>
            <span style={styles.payLabel}>
              <LockIcon size={12} style={{ marginRight: 4, verticalAlign: "middle" }} />
              Pago seguro:
            </span>
            {PAYMENT_METHODS.map((p) => (
              <span key={p} style={styles.payChip}>{p}</span>
            ))}
          </div>

          {/* Envío */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#444" }}>
            <TruckIcon size={14} />
            Envío express 24–48 h · Gratis en pedidos mayores a MX$1,500
          </div>
        </div>
      </div>
    </div>
  );
}