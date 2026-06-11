import { useEffect } from "react";
import { CloseIcon, TruckIcon } from "../icons/Icons";
import { styles } from "../styles/styles";

export default function CartDrawer({ items, totalPrice, onClose, onRemove, onCheckout }) {
  const shipping = totalPrice >= 1500 ? 0 : 149;

  // Cerrar con ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        style={styles.drawerOverlay}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        style={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
      >
        <div style={styles.drawerHead}>
          <h2 style={styles.drawerTitle}>Carrito</h2>
          <button
            style={styles.drawerCloseBtn}
            onClick={onClose}
            aria-label="Cerrar carrito"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={styles.emptyCartBox}>
            <span style={{ fontSize: 32, color: "#222" }} aria-hidden="true">—</span>
            <p style={styles.emptyCartText}>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <div style={styles.cartItemsList} role="list">
              {items.map((item, i) => (
                <div key={`${item.id}-${item.size}-${i}`} style={styles.cartItem} role="listitem">
                  <div style={styles.cartItemImage}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.cartItemImg}
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  </div>
                  <div style={styles.cartItemInfo}>
                    <p style={styles.cartItemName}>{item.name}</p>
                    <p style={styles.cartItemMeta}>
                      Talla {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <div style={styles.cartItemRight}>
                    <p style={styles.cartItemPrice}>
                      MX${(item.price * item.qty).toLocaleString()}
                    </p>
                    <button
                      style={styles.cartRemoveBtn}
                      onClick={() => onRemove(i)}
                      aria-label={`Eliminar ${item.name} del carrito`}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.drawerFoot}>
              <div style={styles.drawerTotalRow}>
                <span style={styles.drawerTotalLabel}>Subtotal</span>
                <span style={styles.drawerTotalAmt}>MX${totalPrice.toLocaleString()}</span>
              </div>
              <p style={styles.shippingNote}>
                <TruckIcon size={13} />
                {shipping === 0
                  ? "Envío gratuito incluido"
                  : `+ MX$${shipping} envío · Gratis desde MX$1,500`}
              </p>
              <button
                style={styles.checkoutBtn}
                onClick={onCheckout}
                aria-label="Proceder al pago"
              >
                Proceder al pago
              </button>
              <div style={styles.drawerPayRow}>
                {["VISA", "MC", "OXXO", "MP", "SPEI"].map((p) => (
                  <span key={p} style={styles.drawerPayChip}>{p}</span>
                ))}
                <span style={styles.drawerSecure}>· Pago seguro</span>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}