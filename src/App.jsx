import { useState, useRef, useCallback, useMemo } from "react";

// Data
import { CATEGORIES } from "./data/categories";
import { JERSEYS }    from "./data/jerseys";

// Styles
import { CSS_ANIMATIONS, styles } from "./styles/styles";

// Hook
import { useCart } from "./hooks/useCart";

// Components
import Navbar         from "./components/Navbar";
import Breadcrumb     from "./components/Breadcrumb";
import Hero           from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import JerseyCard     from "./components/JerseyCard";
import ProductModal   from "./components/ProductModal";
import CartDrawer     from "./components/CartDrawer";
import CheckoutModal  from "./components/CheckoutModal";
import Footer         from "./components/Footer";

// Icons
import { SearchIcon } from "./icons/Icons";

// ── Security: disable right-click context menu and F12 DevTools shortcut ─────
// NOTE: This is a deterrent layer, not a replacement for server-side security.
if (typeof window !== "undefined") {
  window.addEventListener("contextmenu", (e) => e.preventDefault());
  window.addEventListener("keydown", (e) => {
    // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U (view source)
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
      (e.ctrlKey && e.key === "u")
    ) {
      e.preventDefault();
    }
  });
}

// ── Breadcrumb builder ────────────────────────────────────────────────────────
function buildBreadcrumbTrail(page, activeCategory, selectedJersey) {
  const trail = [{ id: "home", label: "Inicio" }];

  if (page === "shop" || page === "product") {
    trail.push({ id: "shop", label: "Catálogo" });
  }

  if ((page === "shop" || page === "product") && activeCategory !== "all") {
    const cat = CATEGORIES.find((c) => c.id === activeCategory);
    if (cat) trail.push({ id: `cat::${cat.id}`, label: cat.label });
  }

  if (page === "product" && selectedJersey) {
    // If we came from a non-filtered view, add the league anyway
    if (activeCategory === "all") {
      const cat = CATEGORIES.find((c) => c.id === selectedJersey.category);
      if (cat) trail.push({ id: `cat::${cat.id}`, label: cat.label });
    }
    trail.push({ id: "product", label: selectedJersey.name });
  }

  return trail;
}

export default function App() {
  const [page,           setPage]           = useState("home");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery,    setSearchQuery]    = useState("");
  const [cartOpen,       setCartOpen]       = useState(false);
  const [checkoutOpen,   setCheckoutOpen]   = useState(false);
  const [selectedJersey, setSelectedJersey] = useState(null);

  const { cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const shopRef = useRef(null);

  // ── Breadcrumb navigation ─────────────────────────────────────────────────
  const breadcrumbTrail = useMemo(
    () => buildBreadcrumbTrail(page, activeCategory, selectedJersey),
    [page, activeCategory, selectedJersey]
  );

  const handleBreadcrumbNav = useCallback((id) => {
    if (id === "home") {
      setPage("home");
      setSelectedJersey(null);
      setActiveCategory("all");
    } else if (id === "shop") {
      setPage("shop");
      setSelectedJersey(null);
    } else if (id.startsWith("cat::")) {
      const catId = id.replace("cat::", "");
      setActiveCategory(catId);
      setPage("shop");
      setSelectedJersey(null);
    }
  }, []);

  // ── Filtered jerseys ──────────────────────────────────────────────────────
  const filteredJerseys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JERSEYS.filter((j) => {
      const matchCat    = activeCategory === "all" || j.category === activeCategory;
      const matchSearch = !q ||
        j.name.toLowerCase().includes(q) ||
        j.subtitle.toLowerCase().includes(q) ||
        j.description?.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleShopNow = useCallback(() => {
    setPage("shop");
    setActiveCategory("all");
    setSearchQuery("");
    requestAnimationFrame(() => {
      shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleCategoryChange = useCallback((cat) => {
    setActiveCategory(cat);
    setPage("shop");
    setSelectedJersey(null);
    setSearchQuery("");
  }, []);

  const handleViewProduct = useCallback((jersey) => {
    setSelectedJersey(jersey);
    setPage("product");
  }, []);

  const handleCloseProduct = useCallback(() => {
    setSelectedJersey(null);
    setPage("shop");
  }, []);

  const handleOpenCart  = useCallback(() => setCartOpen(true),  []);
  const handleCloseCart = useCallback(() => setCartOpen(false), []);

  const handleOpenCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);

  const handleCloseCheckout = useCallback(() => setCheckoutOpen(false), []);

  const handleCheckoutSuccess = useCallback(() => {
    clearCart();
  }, [clearCart]);

  const handleHomeClick = useCallback(() => {
    setPage("home");
    setSelectedJersey(null);
    setActiveCategory("all");
    setSearchQuery("");
  }, []);

  // ── League label for shop header ──────────────────────────────────────────
  const currentLeagueLabel = useMemo(() => {
    if (activeCategory === "all") return "Todos los jerseys";
    return CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "Catálogo";
  }, [activeCategory]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div id="jerseying-root" style={styles.root}>
      <style>{CSS_ANIMATIONS}</style>

      {/* ── Navbar siempre visible ── */}
      <Navbar
        cartCount={totalItems}
        onCartOpen={handleOpenCart}
        onHomeClick={handleHomeClick}
      />

      <div style={styles.mainContent}>
        {/* ── Breadcrumb — aparece en cualquier página distinta de home ── */}
        {page !== "home" && (
          <Breadcrumb
            trail={breadcrumbTrail}
            onNavigate={handleBreadcrumbNav}
          />
        )}

        {/* ── Hero — solo en home ── */}
        {page === "home" && (
          <Hero onShop={handleShopNow} />
        )}

        {/* ── Catálogo — visible en home (destacado) y en shop ── */}
        <section
          ref={shopRef}
          style={{
            ...styles.shopSection,
            borderTop: page === "home" ? "1px solid #141414" : "none",
          }}
          aria-label="Catálogo de jerseys"
        >
          {/* Header de sección */}
          <div style={styles.shopHeader}>
            {page === "home" ? (
              <>
                <h2 style={styles.shopPageTitle}>Colección destacada</h2>
                <p style={styles.shopPageSub}>Los jerseys más populares de la temporada</p>
              </>
            ) : (
              <>
                <h1 style={styles.shopPageTitle}>{currentLeagueLabel}</h1>
                <p style={styles.shopPageSub}>
                  {filteredJerseys.length} jersey{filteredJerseys.length !== 1 ? "s" : ""} disponible{filteredJerseys.length !== 1 ? "s" : ""}
                </p>
              </>
            )}
          </div>

          {/* Controles — búsqueda + contador */}
          <div style={styles.shopControls}>
            <div style={styles.searchBar}>
              <SearchIcon size={16} />
              <input
                style={styles.searchInput}
                placeholder="Buscar por equipo, liga, temporada..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Buscar jerseys"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}
                  aria-label="Limpiar búsqueda"
                >
                  ×
                </button>
              )}
            </div>
            <span style={styles.resultsCount} aria-live="polite">
              {filteredJerseys.length} resultados
            </span>
          </div>

          {/* Filtros de categoría */}
          <CategoryFilter active={activeCategory} onChange={handleCategoryChange} />

          {/* Grid de jerseys */}
          {filteredJerseys.length > 0 ? (
            <div style={styles.grid} role="list" aria-label="Lista de jerseys">
              {filteredJerseys.map((j) => (
                <div key={j.id} role="listitem">
                  <JerseyCard
                    jersey={j}
                    onAdd={addToCart}
                    onView={handleViewProduct}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div style={styles.emptyState} role="status">
              <SearchIcon size={32} />
              <p style={{ color: "#555", fontSize: 15 }}>
                Sin resultados para &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                style={{ background: "none", border: "1px solid #2a2a2a", borderRadius: 8, padding: "8px 18px", color: "#666", cursor: "pointer", fontSize: 13, marginTop: 8 }}
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>

        <Footer />
      </div>

      {/* ── Modals ─────────────────────────────────────────────────────────── */}
      {selectedJersey && page === "product" && (
        <ProductModal
          jersey={selectedJersey}
          onClose={handleCloseProduct}
          onAdd={addToCart}
        />
      )}

      {cartOpen && (
        <CartDrawer
          items={cart}
          totalPrice={totalPrice}
          onClose={handleCloseCart}
          onRemove={removeFromCart}
          onCheckout={handleOpenCheckout}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          items={cart}
          totalPrice={totalPrice}
          onClose={handleCloseCheckout}
          onSuccess={handleCheckoutSuccess}
        />
      )}
    </div>
  );
}