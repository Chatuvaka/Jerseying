import { useState, useEffect, useCallback } from "react";
import { CloseIcon, CheckIcon, LockIcon, TruckIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

const PAYMENT_METHODS = [
  { id: "card",  label: "Tarjeta de crédito / débito" },
  { id: "oxxo",  label: "OXXO Pay" },
  { id: "mp",    label: "MercadoPago" },
  { id: "spei",  label: "SPEI / Transferencia bancaria" },
];

export default function CheckoutModal({ items, totalPrice, onClose, onSuccess }) {
  const [step,   setStep]   = useState(1);
  const [method, setMethod] = useState(null);
  const [done,   setDone]   = useState(false);

  const shipping = totalPrice >= 1500 ? 0 : 149;
  const grandTotal = totalPrice + shipping;

  // Cerrar con ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handlePay = useCallback(() => {
    setDone(true);
    onSuccess?.();
  }, [onSuccess]);

  const STEPS = ["Envío", "Pago", "Confirmar"];

  return (
    <div
      style={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Checkout — proceso de pago"
    >
      <div
        style={styles.checkoutModal}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          style={styles.modalCloseBtn}
          onClick={onClose}
          aria-label="Cerrar checkout"
        >
          <CloseIcon size={18} />
        </button>

        {done ? (
          /* ── Pantalla de éxito ── */
          <div style={styles.successBox} role="status">
            <div style={styles.successCheck} aria-hidden="true">
              <CheckIcon size={24} />
            </div>
            <h2 style={styles.successTitle}>Pedido confirmado</h2>
            <p style={styles.successSub}>
              Tu jersey está en camino. Recibirás un correo de confirmación
              con los datos de seguimiento.
            </p>
            <p style={styles.successOrder} aria-label="Número de orden">
              Orden #JRSY-{String(Math.floor(Math.random() * 90000 + 10000))}
            </p>
            <button style={styles.checkoutBtn} onClick={onClose}>
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            {/* Título */}
            <h2 style={styles.checkoutTitle}>
              <LockIcon size={20} />
              Checkout seguro
            </h2>

            {/* Pasos */}
            <div style={styles.stepsRow} role="list" aria-label="Pasos del checkout">
              {STEPS.map((s, i) => (
                <span key={s} style={{ display: "contents" }}>
                  {i > 0 && <span style={styles.stepSep} aria-hidden="true" />}
                  <div
                    role="listitem"
                    style={{ ...styles.stepItem, ...(step >= i + 1 ? styles.stepItemActive : {}) }}
                    aria-current={step === i + 1 ? "step" : undefined}
                  >
                    <span style={styles.stepNum}>{i + 1}</span>
                    {s}
                  </div>
                </span>
              ))}
            </div>

            {/* ── Paso 1: Envío ── */}
            {step === 1 && (
              <div style={styles.formCol} role="form" aria-label="Datos de envío">
                <input style={styles.input} placeholder="Nombre completo" autoComplete="name" />
                <input style={styles.input} placeholder="Correo electrónico" type="email" autoComplete="email" />
                <input style={styles.input} placeholder="Teléfono" type="tel" autoComplete="tel" />
                <input style={styles.input} placeholder="Calle y número" autoComplete="street-address" />
                <div style={styles.inputRow}>
                  <input style={{ ...styles.input, flex: 1 }} placeholder="Ciudad" autoComplete="address-level2" />
                  <input style={{ ...styles.input, flex: 1 }} placeholder="Estado" autoComplete="address-level1" />
                </div>
                <input style={styles.input} placeholder="Código postal" autoComplete="postal-code" />
                <button style={styles.checkoutBtn} onClick={() => setStep(2)}>
                  Continuar
                </button>
              </div>
            )}

            {/* ── Paso 2: Pago ── */}
            {step === 2 && (
              <div style={styles.formCol} role="form" aria-label="Método de pago">
                <p style={styles.modalLabel}>Selecciona tu método de pago</p>
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m.id}
                    style={{ ...styles.methodBtn, ...(method === m.id ? styles.methodBtnActive : {}) }}
                    onClick={() => setMethod(m.id)}
                    aria-pressed={method === m.id}
                  >
                    {m.label}
                    {method === m.id && (
                      <span style={styles.methodCheck}><CheckIcon size={14} /></span>
                    )}
                  </button>
                ))}

                {method === "card" && (
                  <div style={{ ...styles.formCol, marginTop: 4 }}>
                    <input
                      style={styles.input}
                      placeholder="Número de tarjeta"
                      maxLength={19}
                      autoComplete="cc-number"
                    />
                    <div style={styles.inputRow}>
                      <input style={{ ...styles.input, flex: 1 }} placeholder="MM/AA" autoComplete="cc-exp" />
                      <input style={{ ...styles.input, flex: 1 }} placeholder="CVV" autoComplete="cc-csc" maxLength={4} />
                    </div>
                    <input style={styles.input} placeholder="Nombre en la tarjeta" autoComplete="cc-name" />
                  </div>
                )}

                <button
                  style={{ ...styles.checkoutBtn, ...(method ? {} : { opacity: 0.4, cursor: "not-allowed" }) }}
                  onClick={() => method && setStep(3)}
                  disabled={!method}
                >
                  Continuar
                </button>
              </div>
            )}

            {/* ── Paso 3: Confirmar ── */}
            {step === 3 && (
              <div style={styles.formCol}>
                <p style={styles.modalLabel}>Resumen del pedido</p>
                {items.map((item, i) => (
                  <div key={i} style={styles.summaryLine}>
                    <span style={{ maxWidth: "60%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.name} — T:{item.size} ×{item.qty}
                    </span>
                    <span>MX${(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div style={styles.summaryDivider} />
                <div style={styles.summaryLine}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <TruckIcon size={13} /> Envío
                  </span>
                  <span style={{ color: shipping === 0 ? "#4caf50" : "inherit" }}>
                    {shipping === 0 ? "Gratis" : `MX$${shipping}`}
                  </span>
                </div>
                <div style={styles.summaryTotal} aria-label={`Total: MX$${grandTotal.toLocaleString()}`}>
                  <span>Total</span>
                  <span>MX${grandTotal.toLocaleString()}</span>
                </div>
                <button
                  style={styles.checkoutBtn}
                  onClick={handlePay}
                >
                  <LockIcon size={14} />
                  Pagar MX${grandTotal.toLocaleString()}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}