// VivekApp Studio — Reusable Game / Product Detail Page Renderer
// Usage: Add data-product-id="<id>" and data-root-prefix="../" on <body>.
(function () {
  const ui = window.VivekAppUI;
  if (!ui) return;
  ui.init();

  const body = document.body;
  const productId = body.dataset.productId;
  const basePrefix = body.dataset.rootPrefix || "../";
  const catalogue = window.PRODUCTS_CATALOGUE || [];
  const studio = window.VIVEKAPP_STUDIO || { email: "work.vivekranjansahoo@gmail.com" };
  const product = catalogue.find((p) => p.id === productId);
  if (!product) return;

  const esc = ui.escapeHtml;
  const url = (p) => ui.resolveUrl(p, basePrefix);

  // Update metadata
  document.title = `${product.name}${product.subtitle ? " — " + product.subtitle : ""} | VivekApp Studio`;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.content = product.fullDescription || product.shortDescription;

  // Populate breadcrumb & hero
  const setText = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.textContent = val; };
  setText("detail-breadcrumb", `${product.category} • ${product.type}`);
  setText("detail-name", product.name);
  const subParts = [];
  if (product.subtitle) subParts.push(product.subtitle);
  if (product.platform) subParts.push(product.platform);
  setText("detail-subtitle", subParts.join(" • "));
  setText("detail-tagline", product.tagline || product.shortDescription);
  setText("detail-description", product.fullDescription);
  setText("detail-status", product.status);
  setText("detail-platform", product.platform);

  const pkgEl = document.getElementById("detail-package");
  if (pkgEl) {
    if (product.packageId) {
      pkgEl.textContent = product.packageId;
      pkgEl.hidden = false;
    } else {
      pkgEl.hidden = true;
    }
  }

  const iconEl = document.getElementById("detail-icon");
  if (iconEl) {
    iconEl.src = url(product.icon);
    iconEl.alt = `${product.name} icon`;
  }

  const heroEl = document.getElementById("detail-hero");
  if (heroEl) {
    heroEl.src = url(product.heroImage);
    heroEl.width = product.heroWidth || 1376;
    heroEl.height = product.heroHeight || 768;
    heroEl.alt = `${product.name} showcase artwork`;
  }

  // Primary CTA (live Google Play link when configured, otherwise status pill)
  const ctaWrap = document.getElementById("detail-store-cta");
  if (ctaWrap) {
    if (product.storeLinks && product.storeLinks.googlePlay) {
      ctaWrap.innerHTML = `<a href="${esc(product.storeLinks.googlePlay)}" rel="noopener noreferrer" class="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary text-light-on-primary-container dark:text-dark-on-primary font-label text-label-lg transition-transform duration-state-change hover:scale-[1.02]"><span class="material-symbols-outlined text-title-md" aria-hidden="true">shop</span><span>Get it on Google Play</span></a>`;
    } else {
      const label = (product.storeLinks && product.storeLinks.label) || product.status;
      ctaWrap.innerHTML = `<span class="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary text-light-on-primary-container dark:text-dark-on-primary font-label text-label-lg"><span class="material-symbols-outlined text-title-md" aria-hidden="true">android</span><span>${esc(label)}</span></span>`;
    }
  }

  // Gameplay / feature highlights (3-column grid)
  const highlightsGrid = document.getElementById("detail-highlights");
  if (highlightsGrid && Array.isArray(product.highlights) && product.highlights.length > 0) {
    highlightsGrid.innerHTML = product.highlights.map((h) => `
      <article class="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
        <span class="material-symbols-outlined text-light-primary dark:text-dark-primary text-headline-md" aria-hidden="true">${esc(h.icon || "star")}</span>
        <h3 class="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">${esc(h.title)}</h3>
        <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">${esc(h.description)}</p>
      </article>
    `).join("");
  }

  // Preview gallery
  const galleryGrid = document.getElementById("detail-gallery");
  if (galleryGrid && Array.isArray(product.gallery) && product.gallery.length > 0) {
    galleryGrid.innerHTML = product.gallery.map((img) => `
      <img src="${esc(url(img.src))}" width="${img.width || 1024}" height="${img.height || 500}" loading="lazy" decoding="async" alt="${esc(img.alt || product.name + " preview")}" class="w-full h-auto aspect-[1024/500] object-cover rounded-lg border border-light-outline-variant dark:border-dark-outline-variant">
    `).join("");
  }

  // Legal & Support links
  const privacyLink = document.getElementById("detail-privacy-link");
  if (privacyLink) {
    const pUrl = product.privacyPolicyUrl && !product.privacyPolicyUrl.startsWith("#")
      ? url(product.privacyPolicyUrl)
      : `mailto:${studio.email}?subject=${encodeURIComponent(product.name + " Privacy Policy")}`;
    privacyLink.href = pUrl;
  }

  const termsCard = document.getElementById("detail-terms-card");
  const termsLink = document.getElementById("detail-terms-link");
  if (termsLink && product.termsUrl) {
    termsLink.href = url(product.termsUrl);
    if (termsCard) termsCard.hidden = false;
  } else if (termsCard) {
    termsCard.hidden = true;
  }

  const supportLink = document.getElementById("detail-support-link");
  if (supportLink) {
    supportLink.href = product.supportUrl || `mailto:${studio.email}?subject=${encodeURIComponent(product.name + " Support")}`;
  }

  // Related products (other items in the shared catalogue)
  const relatedGrid = document.getElementById("detail-related");
  if (relatedGrid) {
    const related = catalogue.filter((p) => p.id !== product.id).slice(0, 3);
    if (related.length === 0) {
      relatedGrid.className = "grid grid-cols-1";
      relatedGrid.innerHTML = `
        <a href="${esc(basePrefix)}index.html#contact" class="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-dashed border-light-outline dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container">
          <div class="flex items-center gap-gutter-md">
            <span class="w-12 h-12 rounded-xl bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container inline-flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-title-lg" aria-hidden="true">rocket_launch</span>
            </span>
            <div>
              <span class="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase">Coming Soon</span>
              <h3 class="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">More games &amp; apps coming soon</h3>
              <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">New releases from VivekApp Studio will appear here automatically.</p>
            </div>
          </div>
          <span class="font-label text-label-lg text-light-primary dark:text-dark-primary shrink-0">Stay Updated &rarr;</span>
        </a>
      `;
    } else {
      relatedGrid.innerHTML = related.map((p) => {
        const targetHref = p.pageUrl ? url(p.pageUrl) : `${basePrefix}index.html#explore`;
        return `
          <a href="${esc(targetHref)}" class="group flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container">
            <img src="${esc(url(p.icon))}" width="80" height="80" loading="lazy" decoding="async" alt="${esc(p.name)}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover shrink-0 border border-light-outline-variant dark:border-dark-outline-variant">
            <div class="min-w-0">
              <span class="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase">${esc(p.status)}</span>
              <h3 class="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">${esc(p.name)}</h3>
              <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">${esc(p.shortDescription)}</p>
            </div>
          </a>
        `;
      }).join("");
    }
  }
})();
