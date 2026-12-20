import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { ProductDetail, ProductSummary } from "./types";

type DetailState =
  | { status: "loading"; slug: string }
  | { status: "ready"; product: ProductDetail }
  | { status: "error"; slug: string; message: string };

const formatPrice = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`La richiesta non è riuscita (${response.status}).`);
  }

  return (await response.json()) as T;
}

function ProductDialog({
  state,
  onClose,
  onRetry,
}: {
  state: DetailState;
  onClose: () => void;
  onRetry: (slug: string) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const closeFromBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="product-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={closeFromBackdrop}
    >
      <button
        className="dialog-close"
        type="button"
        aria-label="Chiudi dettagli"
        onClick={() => dialogRef.current?.close()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>

      {state.status === "loading" && (
        <div className="dialog-message" role="status">
          <span className="loading-mark" aria-hidden="true" />
          <h2 id="dialog-title">Caricamento prodotto</h2>
          <p>Un momento, stiamo recuperando i dettagli.</p>
        </div>
      )}

      {state.status === "error" && (
        <div className="dialog-message" role="alert">
          <h2 id="dialog-title">Dettagli non disponibili</h2>
          <p>{state.message}</p>
          <button
            className="text-button"
            type="button"
            onClick={() => onRetry(state.slug)}
          >
            Riprova
          </button>
        </div>
      )}

      {state.status === "ready" && (
        <article className="detail-layout">
          <div className="detail-image">
            <img
              src={state.product.imageUrl}
              alt={state.product.imageAlt}
            />
            <span className="image-caption">
              {state.product.category}
            </span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{state.product.category}</p>
            <h2 id="dialog-title">{state.product.name}</h2>
            <p className="detail-description">{state.product.description}</p>
            <p className="detail-price">{formatPrice.format(state.product.price)}</p>
            <div className="detail-divider" />
            <h3>Dettagli</h3>
            <dl className="spec-list">
              {state.product.details.map((item) => (
                <div className="spec-row" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="demo-note">Prodotto immaginario · scheda dimostrativa</p>
          </div>
        </article>
      )}
    </dialog>
  );
}

export default function App() {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [detailState, setDetailState] = useState<DetailState | null>(null);
  const detailRequest = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    void fetchJson<ProductSummary[]>("/api/products", controller.signal)
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof Error && error.name === "AbortError")) {
          return;
        }
        setLoadError(
          error instanceof Error ? error.message : "Si è verificato un errore.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  async function openProduct(slug: string) {
    detailRequest.current?.abort();
    const controller = new AbortController();
    detailRequest.current = controller;
    setDetailState({ status: "loading", slug });

    try {
      const product = await fetchJson<ProductDetail>(
        `/api/products/${encodeURIComponent(slug)}`,
        controller.signal,
      );
      if (!controller.signal.aborted) {
        setDetailState({ status: "ready", product });
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      setDetailState({
        status: "error",
        slug,
        message:
          error instanceof Error ? error.message : "Si è verificato un errore.",
      });
    }
  }

  function closeDetails() {
    detailRequest.current?.abort();
    detailRequest.current = null;
    setDetailState(null);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Sito Test, catalogo">
          <span className="brand-mark" aria-hidden="true">
            s
          </span>
          <span className="brand-name">
            <strong>Sito Test</strong>
            <small>catalogo dimostrativo</small>
          </span>
        </a>
        <span className="header-note">
          <span className="status-dot" aria-hidden="true" />
          Una selezione immaginaria
        </span>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Una collezione di esempio
            </p>
            <h1 id="hero-title">
              Oggetti di ogni giorno,
              <br />
              <em>scelti con cura.</em>
            </h1>
            <p className="hero-description">
              Una piccola raccolta di prodotti immaginari da esplorare, uno
              alla volta.
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <img
              src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"
              alt=""
            />
            <span className="hero-index">SELEZIONE&nbsp; / &nbsp;01</span>
          </div>
          <div className="hero-footer">
            <span>Catalogo</span>
            <span className="hero-count">{String(products.length || 6).padStart(2, "0")} prodotti</span>
          </div>
        </section>

        <section className="catalog" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">La raccolta</p>
              <h2 id="catalog-title">Prodotti in vetrina</h2>
            </div>
            {!isLoading && !loadError && (
              <span className="product-count">
                {products.length} {products.length === 1 ? "prodotto" : "prodotti"}
              </span>
            )}
          </div>

          {isLoading && (
            <div className="catalog-message" role="status">
              <span className="loading-mark" aria-hidden="true" />
              <p>Caricamento della selezione...</p>
            </div>
          )}

          {loadError && (
            <div className="catalog-message catalog-error" role="alert">
              <p>Non è stato possibile caricare i prodotti. {loadError}</p>
              <button
                className="text-button"
                type="button"
                onClick={() => window.location.reload()}
              >
                Riprova
              </button>
            </div>
          )}

          {!isLoading && !loadError && (
            <div className="product-grid">
              {products.map((product, index) => (
                <button
                  className="product-card"
                  key={product.slug}
                  type="button"
                  onClick={() => void openProduct(product.slug)}
                  aria-label={`Apri i dettagli di ${product.name}`}
                >
                  <span className="product-image">
                    <img
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      loading={index < 3 ? "eager" : "lazy"}
                    />
                    <span className="product-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="image-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                  <span className="product-info">
                    <span className="product-meta">
                      <span className="product-category">{product.category}</span>
                      <span className="product-price">
                        {formatPrice.format(product.price)}
                      </span>
                    </span>
                    <span className="product-name">{product.name}</span>
                    <span className="product-description">
                      {product.shortDescription}
                    </span>
                    <span className="product-action">Scopri il prodotto</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <span>Catalogo di esempio</span>
        <span>Dati e prodotti immaginari</span>
      </footer>

      {detailState && (
        <ProductDialog
          state={detailState}
          onClose={closeDetails}
          onRetry={(slug) => void openProduct(slug)}
        />
      )}
    </div>
  );
}
