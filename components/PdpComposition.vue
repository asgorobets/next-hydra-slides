<template>
  <div class="composition-map">
    <div class="boundary shell cached" data-boundary="NEXT.JS PAGE SHELL · CACHED">
      <div class="browser-bar">
        <span class="browser-dots"><i /><i /><i /></span>
        <span>/products/linea-mini</span>
        <div class="legend" aria-label="Composition map legend">
          <span class="legend-title">OWNER</span>
          <span><i class="owner owner-cms" />CMS</span>
          <span><i class="owner owner-commerce" />Commerce</span>
          <i class="legend-divider" />
          <span class="legend-title">DELIVERY</span>
          <span><i class="mode mode-cached" />cached / revalidated</span>
          <span><i class="mode mode-streamed" />request-time / streamed</span>
        </div>
      </div>

      <div class="storefront">
        <nav class="store-nav">
          <strong>HYDRA</strong>
          <span>Machines</span>
          <span>Coffee</span>
          <span>Journal</span>
          <span class="nav-spacer" />
          <span>Search</span>
          <span>Cart (0)</span>
        </nav>

        <main class="product-layout">
          <section class="boundary commerce cached gallery" data-boundary="COMMERCE · CACHED">
            <div class="thumbnail-rail" aria-hidden="true">
              <span class="thumbnail selected"><i /></span>
              <span class="thumbnail"><i /></span>
              <span class="thumbnail"><i /></span>
            </div>

            <div class="product-art" aria-label="Espresso machine product gallery">
              <span class="gallery-index">01 / 04</span>
              <div class="machine-shadow" />
              <div class="espresso-machine">
                <div class="machine-display">93°</div>
                <div class="machine-dials"><i /><i /></div>
                <div class="group-head" />
                <div class="steam-wand" />
                <div class="drip-tray" />
                <div class="cup"><i /></div>
              </div>
            </div>

            <div class="catalog-caption">
              <strong>Linea Mini</strong>
              <span>4 media assets · SKU LM-B-220</span>
            </div>
          </section>

          <div class="product-details">
            <section class="boundary cms cached editorial" data-boundary="CMS · CACHED">
              <small>THE MORNING RITUAL</small>
              <strong>Espresso, without compromise.</strong>
              <p>Campaign story, merchandising copy, and page composition.</p>
            </section>

            <section class="boundary commerce cached catalog" data-boundary="COMMERCE · CACHED">
              <div class="identity-row">
                <div>
                  <small>LA MARZOCCO</small>
                  <strong>Linea Mini</strong>
                </div>
                <span class="rating">★ 4.8</span>
              </div>

              <div class="variant-row">
                <span>Colour</span>
                <i class="swatch black selected" />
                <i class="swatch steel" />
                <i class="swatch red" />
              </div>

              <div class="boundary commerce streamed purchase" data-boundary="COMMERCE · STREAMED">
                <div>
                  <strong class="price">€4,890</strong>
                  <span class="stock">● 3 in stock</span>
                  <small>Ships tomorrow to Chișinău</small>
                </div>
                <button type="button">Add to cart</button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.composition-map {
  position: relative;
  min-width: 0;
  margin-top: 14px;
  color: #e2e8f0;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}

.legend {
  display: flex;
  margin-left: auto;
  align-items: center;
  gap: 7px;
  color: #cbd5e1;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  font-size: 7px;
  font-weight: 750;
  white-space: nowrap;
}

.legend > span {
  display: inline-flex;
  align-items: center;
}

.legend-title {
  color: #64748b;
  font-family: var(--slidev-font-mono);
  font-size: 6.5px;
  font-weight: 900;
  letter-spacing: 0.12em;
}

.legend-divider {
  width: 1px;
  height: 13px;
  margin: 0 2px;
  background: #334155;
}

.owner {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 4px;
  border: 1.5px solid;
  border-radius: 999px;
}

.owner-cms {
  border-color: #60a5fa;
}

.owner-commerce {
  border-color: #34d399;
}

.mode {
  display: inline-block;
  width: 17px;
  margin-right: 4px;
  border-top: 1.5px solid #cbd5e1;
}

.mode-streamed {
  border-top-style: dashed;
}

.boundary {
  --boundary-color: #94a3b8;
  position: relative;
  min-width: 0;
  border: 1.5px solid var(--boundary-color);
  border-radius: 12px;
}

.boundary::before {
  content: attr(data-boundary);
  position: absolute;
  z-index: 6;
  top: -8px;
  left: 12px;
  padding: 1px 7px 2px;
  border-radius: 4px;
  color: var(--boundary-color);
  background: #080b10;
  font-family: var(--slidev-font-mono);
  font-size: 8px;
  font-weight: 900;
  letter-spacing: 0.09em;
  line-height: 1.25;
  white-space: nowrap;
}

.cached {
  border-style: solid;
}

.streamed {
  border-style: dashed;
}

.cms {
  --boundary-color: #60a5fa;
  background: rgba(37, 99, 235, 0.07);
}

.commerce {
  --boundary-color: #34d399;
  background: rgba(16, 185, 129, 0.055);
}

.shell {
  height: 292px;
  border-radius: 15px;
  background: #080b10;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
}

.shell::before {
  left: 20px;
  color: #94a3b8;
  background: #050505;
}

.browser-bar {
  display: flex;
  height: 25px;
  align-items: center;
  gap: 11px;
  padding: 0 13px;
  border-bottom: 1px solid #1e293b;
  border-radius: 14px 14px 0 0;
  color: #64748b;
  background: #11151b;
  font-family: var(--slidev-font-mono);
  font-size: 8px;
}

.browser-dots {
  display: flex;
  gap: 4px;
}

.browser-dots i {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: #475569;
}

.storefront {
  height: 265px;
  padding: 8px 10px 10px;
}

.store-nav {
  display: flex;
  height: 24px;
  align-items: center;
  gap: 17px;
  padding: 0 4px;
  color: #94a3b8;
  font-size: 8px;
}

.store-nav strong {
  color: #f8fafc;
  font-size: 10px;
  font-weight: 950;
  letter-spacing: 0.16em;
}

.nav-spacer {
  flex: 1;
}

.product-layout {
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 9px;
  height: 207px;
  margin-top: 8px;
}

.gallery {
  display: grid;
  grid-template-columns: 37px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) 20px;
  gap: 7px 9px;
  padding: 15px 9px 8px;
}

.thumbnail-rail {
  display: grid;
  grid-row: 1 / span 2;
  align-content: center;
  gap: 7px;
}

.thumbnail {
  display: grid;
  height: 36px;
  place-items: center;
  border: 1px solid rgba(52, 211, 153, 0.22);
  border-radius: 7px;
  background: #111827;
}

.thumbnail.selected {
  border-color: #34d399;
}

.thumbnail i {
  width: 20px;
  height: 16px;
  border-radius: 4px 4px 2px 2px;
  background: linear-gradient(145deg, #64748b, #1e293b 60%, #0f172a);
  box-shadow: inset 0 -3px #020617;
}

.thumbnail:nth-child(2) i {
  transform: rotate(-8deg) scale(0.9);
}

.thumbnail:nth-child(3) i {
  transform: rotate(8deg) scale(0.82);
}

.product-art {
  position: relative;
  display: grid;
  min-width: 0;
  place-items: center;
  overflow: hidden;
  border-radius: 9px;
  background:
    radial-gradient(circle at 50% 38%, rgba(148, 163, 184, 0.24), transparent 42%),
    linear-gradient(145deg, #161c25, #0b0f16);
}

.product-art::after {
  content: "";
  position: absolute;
  right: -28px;
  bottom: -42px;
  width: 120px;
  height: 120px;
  border: 1px solid rgba(52, 211, 153, 0.12);
  border-radius: 999px;
}

.gallery-index {
  position: absolute;
  top: 7px;
  right: 8px;
  color: #64748b;
  font-family: var(--slidev-font-mono);
  font-size: 7px;
}

.machine-shadow {
  position: absolute;
  bottom: 18px;
  width: 148px;
  height: 18px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.48);
  filter: blur(7px);
}

.espresso-machine {
  position: relative;
  z-index: 1;
  width: 143px;
  height: 112px;
  border: 1px solid #64748b;
  border-radius: 18px 18px 7px 7px;
  background: linear-gradient(145deg, #64748b, #263244 52%, #0f172a);
  box-shadow:
    inset 0 1px rgba(255, 255, 255, 0.24),
    0 16px 24px rgba(0, 0, 0, 0.4);
}

.espresso-machine::before {
  content: "";
  position: absolute;
  top: 42px;
  left: 0;
  right: 0;
  height: 2px;
  background: #0f172a;
  box-shadow: 0 3px rgba(148, 163, 184, 0.15);
}

.machine-display {
  position: absolute;
  top: 13px;
  left: 50px;
  padding: 3px 9px;
  border-radius: 4px;
  color: #facc15;
  background: #020617;
  font-family: var(--slidev-font-mono);
  font-size: 7px;
  box-shadow: inset 0 0 0 1px #334155;
}

.machine-dials {
  position: absolute;
  top: 15px;
  right: 14px;
  display: flex;
  gap: 5px;
}

.machine-dials i {
  width: 8px;
  height: 8px;
  border: 2px solid #cbd5e1;
  border-radius: 999px;
  background: #334155;
}

.group-head {
  position: absolute;
  top: 50px;
  left: 47px;
  width: 49px;
  height: 12px;
  border-radius: 3px;
  background: #020617;
  box-shadow: 0 6px 0 -3px #94a3b8;
}

.steam-wand {
  position: absolute;
  top: 55px;
  right: 22px;
  width: 3px;
  height: 35px;
  border-radius: 2px;
  background: #cbd5e1;
  transform: rotate(-12deg);
  transform-origin: top;
}

.drip-tray {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 7px;
  height: 8px;
  border-radius: 2px 2px 5px 5px;
  background: repeating-linear-gradient(90deg, #020617 0 5px, #334155 5px 7px);
}

.cup {
  position: absolute;
  bottom: 15px;
  left: 54px;
  width: 31px;
  height: 24px;
  border: 2px solid #f8fafc;
  border-radius: 3px 3px 10px 10px;
  background: #cbd5e1;
}

.cup i {
  position: absolute;
  top: 4px;
  right: -10px;
  width: 10px;
  height: 10px;
  border: 2px solid #f8fafc;
  border-left: 0;
  border-radius: 0 7px 7px 0;
}

.catalog-caption {
  display: flex;
  min-width: 0;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.catalog-caption strong {
  color: #f8fafc;
  font-size: 11px;
  line-height: 1;
}

.catalog-caption span {
  overflow: hidden;
  color: #64748b;
  font-family: var(--slidev-font-mono);
  font-size: 6.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-details {
  display: grid;
  grid-template-rows: 76px minmax(0, 1fr);
  gap: 9px;
  min-width: 0;
}

.editorial {
  padding: 15px 12px 8px;
}

.editorial small,
.identity-row small {
  display: block;
  color: #60a5fa;
  font-size: 6.5px;
  font-weight: 900;
  letter-spacing: 0.11em;
}

.editorial strong {
  display: block;
  margin-top: 3px;
  color: #f8fafc;
  font-size: 13px;
  font-weight: 900;
  line-height: 1.05;
}

.editorial p {
  margin: 4px 0 0;
  color: #94a3b8;
  font-size: 7px;
  line-height: 1.2;
}

.catalog {
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr);
  gap: 4px;
  padding: 15px 9px 7px;
}

.identity-row,
.variant-row {
  display: flex;
  min-width: 0;
  align-items: center;
}

.identity-row {
  justify-content: space-between;
}

.identity-row small {
  color: #34d399;
}

.identity-row strong {
  display: block;
  margin-top: 1px;
  color: #f8fafc;
  font-size: 11px;
  line-height: 1;
}

.rating {
  color: #facc15;
  font-size: 7px;
  font-weight: 800;
}

.variant-row {
  gap: 6px;
  color: #94a3b8;
  font-size: 7px;
}

.variant-row > span {
  margin-right: 2px;
}

.swatch {
  width: 9px;
  height: 9px;
  border: 1px solid #64748b;
  border-radius: 999px;
}

.swatch.selected {
  box-shadow: 0 0 0 2px #080b10, 0 0 0 3px #34d399;
}

.swatch.black {
  background: #111827;
}

.swatch.steel {
  background: #94a3b8;
}

.swatch.red {
  background: #b91c1c;
}

.purchase {
  display: grid;
  grid-template-columns: 1fr 92px;
  align-items: end;
  gap: 8px;
  min-height: 0;
  padding: 13px 7px 6px;
  background:
    repeating-linear-gradient(
      135deg,
      rgba(16, 185, 129, 0.025) 0 6px,
      rgba(16, 185, 129, 0.09) 6px 12px
    ),
    #0b1213;
  box-shadow: 0 0 16px rgba(52, 211, 153, 0.08);
}

.purchase::before {
  left: 8px;
  background: #0b1213;
}

.price {
  display: block;
  color: #f8fafc;
  font-size: 15px;
  font-weight: 950;
  line-height: 1;
}

.stock {
  display: inline-block;
  margin-top: 3px;
  color: #34d399;
  font-size: 6.5px;
  font-weight: 850;
}

.purchase small {
  display: block;
  margin-top: 2px;
  color: #94a3b8;
  font-size: 6px;
}

.purchase button {
  height: 27px;
  border: 0;
  border-radius: 6px;
  color: #020617;
  background: #facc15;
  font-size: 8px;
  font-weight: 950;
}
</style>
