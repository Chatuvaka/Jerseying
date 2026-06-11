export const CSS_ANIMATIONS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  #jerseying-root {
    overflow-y: auto;
    height: 100vh;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  /* ── Scrollbar ── */
  #jerseying-root::-webkit-scrollbar { width: 6px; }
  #jerseying-root::-webkit-scrollbar-track { background: #0a0a0a; }
  #jerseying-root::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 3px; }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes pulse {
    0%,100% { opacity: 1; }
    50%      { opacity: 0.6; }
  }
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
  }
  @keyframes overlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  /* ── Utility ── */
  .jerseying-shimmer {
    background: linear-gradient(90deg, #c89b3c, #f0d080, #c89b3c);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 3s linear infinite;
  }

  /* ── Responsive helpers ── */
  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
  @media (min-width: 769px) {
    .hide-desktop { display: none !important; }
  }

  /* ── Focus visible ── */
  button:focus-visible, a:focus-visible {
    outline: 2px solid #c89b3c;
    outline-offset: 2px;
  }

  /* ── Image placeholder animation ── */
  .img-placeholder {
    background: linear-gradient(90deg, #1a1a1a 25%, #222 50%, #1a1a1a 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  /* ── Prevent text selection on UI elements ── */
  button { user-select: none; -webkit-user-select: none; }
`;

export const styles = {
  // ── ROOT ───────────────────────────────────────────────────────────────────
  root: {
    background: "#0a0a0a",
    color: "#f0ede8",
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    minHeight: "100vh",
    overflowX: "hidden",
  },
  mainContent: { paddingTop: 68 },

  // ── NAVBAR ─────────────────────────────────────────────────────────────────
  navbar: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    height: 68,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 clamp(16px, 3vw, 32px)",
    background: "rgba(10,10,10,0.85)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(200,155,60,0.15)",
    transition: "border-color .3s, background .3s",
  },
  navbarScrolled: {
    background: "rgba(10,10,10,0.97)",
    borderBottom: "1px solid rgba(200,155,60,0.28)",
  },
  logoBtn: {
    background: "none", border: "none", cursor: "pointer",
    display: "flex", alignItems: "center", gap: 10, padding: 0,
  },
  logoText: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(20px, 3vw, 26px)", letterSpacing: 4,
  },
  logoDot: { color: "#c89b3c", fontSize: 11, alignSelf: "flex-start", marginTop: 3 },
  navCenter: { flex: 1, textAlign: "center" },
  navTagline: {
    fontSize: "clamp(9px, 1.5vw, 11px)",
    letterSpacing: 3, color: "#555", textTransform: "uppercase",
  },
  navRight: { display: "flex", alignItems: "center", gap: 12 },
  cartBtn: {
    background: "none", border: "1px solid rgba(200,155,60,0.35)",
    borderRadius: 10, padding: "7px 14px", cursor: "pointer",
    color: "#f0ede8", position: "relative",
    display: "flex", alignItems: "center", gap: 8,
    transition: "border-color .2s, background .2s",
    minWidth: 48,
  },
  cartBadge: {
    position: "absolute", top: -7, right: -7,
    background: "#c89b3c", color: "#0a0a0a",
    borderRadius: 10, minWidth: 20, height: 20,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 10, fontWeight: 700, padding: "0 4px",
  },

  // ── BREADCRUMB ─────────────────────────────────────────────────────────────
  breadcrumbWrapper: {
    padding: "clamp(10px,2vw,16px) clamp(16px,3vw,32px) 0",
    animation: "fadeUp .25s ease",
  },
  breadcrumbNav: {
    display: "flex", alignItems: "center", flexWrap: "wrap",
    gap: 4, fontSize: 13,
  },
  breadcrumbItem: {
    display: "flex", alignItems: "center", gap: 4,
  },
  breadcrumbLink: {
    background: "none", border: "none", cursor: "pointer",
    color: "#c89b3c", fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    padding: "2px 0",
    textDecoration: "none",
    borderBottom: "1px solid transparent",
    transition: "border-color .15s",
    display: "flex", alignItems: "center", gap: 5,
  },
  breadcrumbSep: {
    color: "#333", fontSize: 15, lineHeight: 1,
    userSelect: "none",
  },
  breadcrumbCurrent: {
    color: "#888", fontSize: 13,
  },

  // ── HERO ───────────────────────────────────────────────────────────────────
  hero: {
    padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    gap: "clamp(24px,4vw,60px)",
    position: "relative", overflow: "hidden",
    minHeight: "min(90vh, 700px)",
    background: "#0a0a0a",
  },
  heroGrid: {
    position: "absolute", inset: 0,
    backgroundImage: "linear-gradient(rgba(200,155,60,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(200,155,60,0.035) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    pointerEvents: "none",
  },
  heroAccentLine: {
    position: "absolute", left: 0, top: 0, bottom: 0,
    width: 3, background: "linear-gradient(180deg, transparent, #c89b3c 30%, #c89b3c 70%, transparent)",
  },
  heroContent: {
    flex: 1, maxWidth: 600, position: "relative", zIndex: 1,
    animation: "fadeUp .7s ease",
  },
  heroPill: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "rgba(200,155,60,0.08)",
    border: "1px solid rgba(200,155,60,0.25)",
    borderRadius: 4, padding: "5px 14px",
    fontSize: 11, letterSpacing: 2.5, color: "#c89b3c",
    marginBottom: 28, textTransform: "uppercase",
    fontWeight: 500,
  },
  heroTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(44px, 7vw, 88px)",
    letterSpacing: "clamp(2px, 0.5vw, 6px)",
    lineHeight: 0.95, marginBottom: 20,
    color: "#f0ede8",
  },
  heroTitleAccent: {
    display: "block",
    background: "linear-gradient(90deg, #c89b3c, #f0d080, #c89b3c)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    animation: "shimmer 4s linear infinite",
  },
  heroDivider: {
    width: 48, height: 2,
    background: "linear-gradient(90deg, #c89b3c, transparent)",
    margin: "20px 0",
  },
  heroDescription: {
    fontSize: "clamp(14px, 2vw, 16px)", lineHeight: 1.75,
    color: "#888", marginBottom: 36, maxWidth: 480,
  },
  heroDescStrong: { color: "#bbb", fontWeight: 500 },
  heroCta: {
    display: "inline-flex", alignItems: "center", gap: 12,
    background: "linear-gradient(135deg, #c89b3c, #d4a94a)",
    border: "none", borderRadius: 10,
    padding: "14px 28px", cursor: "pointer",
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 18, letterSpacing: 2.5, color: "#0a0a0a",
    transition: "transform .2s, box-shadow .2s",
    boxShadow: "0 6px 24px rgba(200,155,60,0.25)",
    textDecoration: "none",
    fontWeight: "normal",
  },
  heroCtaSecondary: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "none", border: "1px solid rgba(200,155,60,0.3)",
    borderRadius: 10, padding: "13px 24px", cursor: "pointer",
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 16, letterSpacing: 2, color: "#c89b3c",
    transition: "border-color .2s, background .2s",
    marginLeft: 12,
  },
  heroActions: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 48 },
  heroStats: {
    display: "flex", gap: "clamp(16px, 3vw, 36px)", alignItems: "center",
    paddingTop: 32, borderTop: "1px solid #1a1a1a",
    flexWrap: "wrap",
  },
  heroStat: { display: "flex", flexDirection: "column", gap: 2 },
  heroStatNum: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(22px, 3vw, 32px)", color: "#c89b3c", lineHeight: 1,
  },
  heroStatLabel: { fontSize: 10, color: "#444", letterSpacing: 2.5, textTransform: "uppercase" },
  heroStatDivider: { width: 1, height: 32, background: "#1e1e1e", flexShrink: 0 },
  heroVisual: {
    flexShrink: 0, position: "relative",
    display: "flex", alignItems: "center", justifyContent: "center",
  },

  // ── SHOP SECTION ───────────────────────────────────────────────────────────
  shopSection: {
    padding: "clamp(24px,4vw,48px) clamp(16px,3vw,32px) 60px",
    animation: "fadeUp .4s ease",
  },
  shopHeader: { marginBottom: "clamp(16px,3vw,32px)" },
  shopPageTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(28px,5vw,44px)", letterSpacing: 4,
    color: "#f0ede8", marginBottom: 4,
  },
  shopPageSub: { color: "#555", fontSize: 14 },

  // ── CONTROLS ───────────────────────────────────────────────────────────────
  shopControls: {
    display: "flex", alignItems: "center",
    gap: 12, marginBottom: 16, flexWrap: "wrap",
  },
  searchBar: {
    flex: 1, minWidth: 200,
    display: "flex", alignItems: "center", gap: 10,
    background: "#111", border: "1px solid #1e1e1e",
    borderRadius: 10, padding: "10px 16px",
    transition: "border-color .2s",
  },
  searchInput: {
    flex: 1, background: "none", border: "none", outline: "none",
    color: "#f0ede8", fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    minWidth: 0,
  },
  resultsCount: { color: "#444", fontSize: 13, whiteSpace: "nowrap", flexShrink: 0 },

  // ── CATEGORY BAR ───────────────────────────────────────────────────────────
  catBar: {
    overflowX: "auto", scrollbarWidth: "none",
    marginBottom: "clamp(16px,3vw,28px)", paddingBottom: 4,
  },
  catBarInner: { display: "flex", gap: 8, width: "max-content" },
  catBtn: {
    background: "#111", border: "1px solid #1e1e1e",
    borderRadius: 8, padding: "7px 18px",
    color: "#666", fontSize: 13, cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    whiteSpace: "nowrap", transition: "all .15s",
    letterSpacing: 0.3,
  },
  catBtnActive: {
    background: "rgba(200,155,60,0.1)",
    border: "1px solid rgba(200,155,60,0.4)",
    color: "#c89b3c",
  },

  // ── GRID ───────────────────────────────────────────────────────────────────
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
    gap: "clamp(12px, 2vw, 20px)",
  },

  // ── JERSEY CARD ────────────────────────────────────────────────────────────
  card: {
    background: "#111",
    border: "1px solid #1e1e1e",
    borderRadius: 16, overflow: "hidden",
    cursor: "pointer",
    transition: "transform .2s, border-color .2s, box-shadow .2s",
    display: "flex", flexDirection: "column",
  },
  cardHover: {
    transform: "translateY(-4px)",
    borderColor: "rgba(200,155,60,0.25)",
    boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
  },
  cardImageWrap: {
    aspectRatio: "4/3", position: "relative", overflow: "hidden",
    background: "#161616",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  cardImage: { width: "100%", height: "100%", objectFit: "contain", padding: 16 },
  cardImagePlaceholder: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", gap: 8,
    color: "#2a2a2a", fontSize: 12, letterSpacing: 1,
    textTransform: "uppercase", padding: 24,
    width: "100%", height: "100%",
  },
  cardAccentBar: {
    height: 3, width: "100%",
    transition: "opacity .2s",
  },
  cardBody: { padding: "14px 16px 16px", flex: 1, display: "flex", flexDirection: "column" },
  cardLeague: {
    fontSize: 10, color: "#555",
    letterSpacing: 2, textTransform: "uppercase",
    marginBottom: 6,
  },
  cardName: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(17px, 2.5vw, 20px)", letterSpacing: 1.5,
    color: "#f0ede8", marginBottom: 2, lineHeight: 1.1,
  },
  cardSub: { fontSize: 11, color: "#444", marginBottom: 10 },
  cardSizes: { display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 },
  sizeBtn: {
    background: "#181818", border: "1px solid #252525",
    borderRadius: 6, padding: "4px 9px",
    fontSize: 11, color: "#666", cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all .12s", lineHeight: 1.4,
  },
  sizeBtnActive: {
    background: "rgba(200,155,60,0.15)",
    border: "1px solid rgba(200,155,60,0.5)",
    color: "#c89b3c",
  },
  sizeHint: { fontSize: 11, color: "#c89b3c", marginBottom: 8, letterSpacing: 0.3 },
  cardFooter: {
    display: "flex", alignItems: "center",
    justifyContent: "space-between", marginTop: "auto",
  },
  cardPrice: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(19px, 2.5vw, 22px)", color: "#c89b3c",
  },
  addBtn: {
    width: 36, height: 36, borderRadius: 9,
    background: "#181818", border: "1px solid #252525",
    cursor: "pointer", color: "#666",
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "all .15s", flexShrink: 0,
  },
  addBtnReady: {
    background: "rgba(200,155,60,0.12)",
    border: "1px solid rgba(200,155,60,0.4)",
    color: "#c89b3c",
  },
  addBtnDone: { background: "#0d2a0d", border: "1px solid #1a4a1a", color: "#4caf50" },

  // ── PRODUCT MODAL ──────────────────────────────────────────────────────────
  overlay: {
    position: "fixed", inset: 0, zIndex: 200,
    background: "rgba(0,0,0,0.82)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "clamp(8px, 2vw, 20px)",
    animation: "overlayIn .2s ease",
    overflowY: "auto",
  },
  modal: {
    background: "#111",
    border: "1px solid #252525",
    borderRadius: 20, padding: "clamp(20px, 3vw, 32px)",
    display: "flex", gap: "clamp(16px, 3vw, 32px)",
    maxWidth: 820, width: "100%",
    position: "relative",
    maxHeight: "calc(100vh - 40px)",
    overflowY: "auto",
    animation: "fadeUp .25s ease",
  },
  modalCloseBtn: {
    position: "absolute", top: 14, right: 14,
    background: "#1a1a1a", border: "1px solid #252525",
    borderRadius: 9, padding: 7, cursor: "pointer",
    color: "#888", display: "flex", zIndex: 1,
    transition: "color .15s, border-color .15s",
  },
  modalImageCol: { flex: "0 0 clamp(200px, 35%, 300px)" },
  modalImageWrap: {
    aspectRatio: "1",
    borderRadius: 14, overflow: "hidden",
    background: "#161616",
    display: "flex", alignItems: "center", justifyContent: "center",
    marginBottom: 16,
    border: "1px solid #1e1e1e",
  },
  modalImage: { width: "100%", height: "100%", objectFit: "contain", padding: 20 },
  modalFeatures: { display: "flex", flexDirection: "column", gap: 7 },
  modalFeatureRow: {
    fontSize: 12, color: "#555",
    display: "flex", alignItems: "center", gap: 8,
  },
  modalFeatureDot: {
    width: 5, height: 5, borderRadius: "50%",
    background: "#c89b3c", flexShrink: 0,
  },
  modalInfoCol: { flex: 1, display: "flex", flexDirection: "column", gap: 12, minWidth: 0 },
  modalLeague: { fontSize: 11, color: "#c89b3c", letterSpacing: 2.5, textTransform: "uppercase" },
  modalTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: 2,
    color: "#f0ede8", lineHeight: 1, marginBottom: 2,
  },
  modalSubtitle: { fontSize: 13, color: "#555" },
  modalDesc: { fontSize: 14, color: "#777", lineHeight: 1.7 },
  modalPrice: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(28px, 4vw, 38px)", color: "#c89b3c",
  },
  modalLabel: {
    fontSize: 10, color: "#444", letterSpacing: 2.5,
    textTransform: "uppercase", marginBottom: 8,
  },
  modalSizes: { display: "flex", flexWrap: "wrap", gap: 8 },
  modalSizeBtn: {
    background: "#181818", border: "1px solid #252525",
    borderRadius: 9, padding: "9px 16px",
    fontSize: 13, color: "#666", cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all .12s",
  },
  modalSizeBtnActive: {
    background: "rgba(200,155,60,0.15)",
    border: "1px solid #c89b3c",
    color: "#c89b3c", fontWeight: 600,
  },
  modalSizeHint: { fontSize: 11, color: "#555", marginTop: 6 },
  qtyRow: { display: "flex", alignItems: "center", gap: 14 },
  qtyBtn: {
    width: 34, height: 34, borderRadius: 9,
    background: "#181818", border: "1px solid #252525",
    color: "#f0ede8", fontSize: 18, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif", transition: "background .12s",
  },
  qtyNum: { fontSize: 18, fontWeight: 500, minWidth: 22, textAlign: "center" },
  modalAddBtn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg, #c89b3c, #d4a94a)",
    border: "none", borderRadius: 12, cursor: "pointer",
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 17, letterSpacing: 2, color: "#0a0a0a",
    transition: "opacity .2s, transform .1s",
    boxShadow: "0 4px 16px rgba(200,155,60,0.2)",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
  },
  modalAddBtnDone: {
    background: "linear-gradient(135deg, #1d4d1d, #2d7a2d)",
    color: "#fff", boxShadow: "none",
  },
  modalAddBtnDisabled: { opacity: 0.35, cursor: "not-allowed" },
  paymentRow: {
    display: "flex", alignItems: "center", flexWrap: "wrap",
    gap: 8, paddingTop: 10, borderTop: "1px solid #1a1a1a",
  },
  payLabel: { fontSize: 11, color: "#3a3a3a" },
  payChip: {
    background: "#181818", border: "1px solid #222",
    borderRadius: 6, padding: "3px 10px",
    fontSize: 11, color: "#555", letterSpacing: 0.3,
  },

  // ── CART DRAWER ────────────────────────────────────────────────────────────
  drawerOverlay: {
    position: "fixed", inset: 0, zIndex: 200,
    background: "rgba(0,0,0,0.6)",
    animation: "overlayIn .2s ease",
  },
  drawer: {
    position: "fixed", top: 0, right: 0, bottom: 0,
    width: "min(420px, 100vw)",
    background: "#111", borderLeft: "1px solid #1e1e1e",
    display: "flex", flexDirection: "column",
    zIndex: 201,
    animation: "slideIn .25s ease",
  },
  drawerHead: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "20px 24px 16px", borderBottom: "1px solid #1a1a1a",
    flexShrink: 0,
  },
  drawerTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 26, letterSpacing: 3,
  },
  drawerCloseBtn: {
    background: "#1a1a1a", border: "1px solid #252525",
    borderRadius: 9, padding: 7, cursor: "pointer",
    color: "#777", display: "flex", transition: "color .15s",
  },
  cartItemsList: { flex: 1, overflowY: "auto", padding: "4px 0" },
  cartItem: {
    display: "flex", gap: 12, alignItems: "center",
    padding: "12px 24px", borderBottom: "1px solid #141414",
  },
  cartItemImage: {
    width: 52, height: 52, borderRadius: 10, flexShrink: 0,
    background: "#181818", border: "1px solid #222",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  },
  cartItemImg: { width: "100%", height: "100%", objectFit: "contain", padding: 4 },
  cartItemInfo: { flex: 1, minWidth: 0 },
  cartItemName: { fontSize: 13, fontWeight: 500, marginBottom: 3, color: "#e0ddd8" },
  cartItemMeta: { fontSize: 11, color: "#444" },
  cartItemRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 },
  cartItemPrice: { fontSize: 14, color: "#c89b3c", fontWeight: 600 },
  cartRemoveBtn: {
    background: "none", border: "none", cursor: "pointer",
    color: "#333", fontSize: 18, lineHeight: 1, padding: 0,
    transition: "color .12s",
  },
  emptyCartBox: {
    flex: 1, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: 12,
    color: "#333",
  },
  emptyCartText: { fontSize: 14, color: "#444" },
  drawerFoot: {
    padding: "16px 24px 24px", borderTop: "1px solid #1a1a1a",
    flexShrink: 0,
  },
  drawerTotalRow: { display: "flex", justifyContent: "space-between", marginBottom: 8 },
  drawerTotalLabel: { fontSize: 14, color: "#666" },
  drawerTotalAmt: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 24, color: "#c89b3c",
  },
  shippingNote: { fontSize: 12, color: "#444", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 },
  checkoutBtn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg, #c89b3c, #d4a94a)",
    border: "none", borderRadius: 12, cursor: "pointer",
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 17, letterSpacing: 2, color: "#0a0a0a",
    boxShadow: "0 4px 16px rgba(200,155,60,0.2)",
    marginBottom: 10, transition: "opacity .2s",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
  },
  drawerPayRow: { display: "flex", alignItems: "center", gap: 8, justifyContent: "center" },
  drawerPayChip: { fontSize: 12, color: "#333" },
  drawerSecure: { fontSize: 11, color: "#333", marginLeft: 4 },

  // ── CHECKOUT ───────────────────────────────────────────────────────────────
  checkoutModal: {
    background: "#111",
    border: "1px solid #252525",
    borderRadius: 20, padding: "clamp(20px, 3vw, 32px)",
    maxWidth: 520, width: "100%",
    position: "relative",
    maxHeight: "calc(100vh - 40px)",
    overflowY: "auto",
    animation: "fadeUp .25s ease",
    display: "flex", flexDirection: "column", gap: 20,
  },
  checkoutTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 28, letterSpacing: 3,
    display: "flex", alignItems: "center", gap: 10,
  },
  stepsRow: { display: "flex", alignItems: "center", gap: 8 },
  stepItem: {
    display: "flex", alignItems: "center", gap: 6,
    fontSize: 12, color: "#333", transition: "color .2s",
  },
  stepItemActive: { color: "#c89b3c" },
  stepNum: {
    width: 22, height: 22, borderRadius: "50%",
    background: "#1a1a1a", border: "1px solid #2a2a2a",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 11, fontWeight: 600, flexShrink: 0,
  },
  stepSep: { flex: 1, height: 1, background: "#1a1a1a", maxWidth: 20 },
  formCol: { display: "flex", flexDirection: "column", gap: 10 },
  input: {
    background: "#181818", border: "1px solid #252525",
    borderRadius: 9, padding: "11px 14px",
    color: "#f0ede8", fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    outline: "none", width: "100%",
    transition: "border-color .15s",
  },
  inputRow: { display: "flex", gap: 10 },
  methodBtn: {
    background: "#181818", border: "1px solid #252525",
    borderRadius: 10, padding: "12px 18px",
    color: "#666", fontSize: 14, cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    textAlign: "left", transition: "all .12s",
    display: "flex", alignItems: "center", gap: 10,
  },
  methodBtnActive: {
    background: "rgba(200,155,60,0.08)",
    border: "1px solid rgba(200,155,60,0.45)",
    color: "#f0ede8",
  },
  methodCheck: { color: "#c89b3c", marginLeft: "auto" },
  summaryLine: {
    display: "flex", justifyContent: "space-between",
    fontSize: 13, color: "#666", padding: "4px 0",
  },
  summaryDivider: { height: 1, background: "#1a1a1a", margin: "6px 0" },
  summaryTotal: {
    display: "flex", justifyContent: "space-between",
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 22, color: "#c89b3c", marginTop: 8,
  },

  // ── SUCCESS ────────────────────────────────────────────────────────────────
  successBox: {
    display: "flex", flexDirection: "column",
    alignItems: "center", textAlign: "center", gap: 14,
    padding: "32px 16px",
  },
  successCheck: {
    width: 56, height: 56, borderRadius: "50%",
    background: "rgba(76,175,80,0.12)",
    border: "1px solid rgba(76,175,80,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#4caf50",
  },
  successTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 32, letterSpacing: 3, color: "#4caf50",
  },
  successSub: { color: "#777", fontSize: 14, lineHeight: 1.7, maxWidth: 320 },
  successOrder: {
    background: "#181818", border: "1px solid #252525",
    borderRadius: 9, padding: "8px 20px",
    fontSize: 13, color: "#c89b3c", letterSpacing: 2,
  },

  // ── EMPTY STATE ────────────────────────────────────────────────────────────
  emptyState: {
    textAlign: "center", padding: "60px 20px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
    color: "#333",
  },

  // ── FOOTER ─────────────────────────────────────────────────────────────────
  footer: {
    textAlign: "center",
    padding: "clamp(32px,5vw,60px) clamp(16px,3vw,32px) 32px",
    borderTop: "1px solid #141414",
    background: "#080808",
  },
  footerLogo: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "clamp(26px,4vw,38px)", letterSpacing: 6, color: "#c89b3c",
    marginBottom: 8,
  },
  footerSub: { color: "#2e2e2e", fontSize: 12, marginBottom: 20 },
  footerLinks: {
    display: "flex", gap: "clamp(12px,2vw,24px)",
    justifyContent: "center", flexWrap: "wrap", marginBottom: 20,
  },
  footerLink: { fontSize: 12, color: "#333", cursor: "pointer", letterSpacing: 0.5 },
  footerCopy: { fontSize: 11, color: "#222" },
};