/**
 * TapePro - Industrial E-Commerce Theme Engine
 * Complete Vanilla JS implementation for Shopify Online Store 2.0
 */

(function () {
  'use strict';

  // Format money helper
  function formatMoney(cents) {
    if (typeof cents !== 'number') {
      cents = parseInt(cents, 10) || 0;
    }
    const dollars = (cents / 100).toFixed(2);
    const format = window.TapePro && window.TapePro.moneyFormat ? window.TapePro.moneyFormat : '${{amount}}';
    return format.replace('{{amount}}', dollars).replace('{{amount_no_decimals}}', Math.round(cents / 100));
  }

  // Toast Notification System
  const Toast = {
    elem: null,
    timeoutId: null,
    init() {
      this.elem = document.getElementById('QuickToast');
    },
    show(message, type = 'success') {
      if (!this.elem) this.init();
      if (!this.elem) return;

      const textElem = this.elem.querySelector('.toast-message');
      if (textElem) textElem.textContent = message;

      this.elem.classList.add('active');
      clearTimeout(this.timeoutId);
      this.timeoutId = setTimeout(() => {
        this.elem.classList.remove('active');
      }, 4000);
    }
  };

  // Cart Drawer & Ajax Cart Controller
  const CartDrawer = {
    overlay: null,
    drawer: null,
    itemsContainer: null,
    subtotalElem: null,
    badgeElem: null,
    shippingText: null,
    shippingFill: null,

    init() {
      this.overlay = document.getElementById('CartDrawerOverlay');
      this.drawer = document.getElementById('CartDrawer');
      this.itemsContainer = document.getElementById('CartDrawerItems');
      this.subtotalElem = document.getElementById('CartDrawerSubtotal');
      this.badgeElem = document.querySelector('.cart-count-badge');
      this.shippingText = document.getElementById('ShippingBarText');
      this.shippingFill = document.getElementById('ShippingProgressFill');

      // Bind Triggers
      document.querySelectorAll('[data-cart-drawer-trigger]').forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
          e.preventDefault();
          this.open();
        });
      });

      document.querySelectorAll('[data-cart-drawer-close]').forEach((closer) => {
        closer.addEventListener('click', () => this.close());
      });

      if (this.overlay) {
        this.overlay.addEventListener('click', () => this.close());
      }

      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.close();
          SearchModal.close();
        }
      });

      this.bindCartActions();
    },

    open() {
      if (!this.drawer) return;
      this.refresh();
      this.drawer.classList.add('active');
      if (this.overlay) this.overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    },

    close() {
      if (!this.drawer) return;
      this.drawer.classList.remove('active');
      if (this.overlay) this.overlay.classList.remove('active');
      document.body.style.overflow = '';
    },

    bindCartActions() {
      if (!this.drawer) return;

      this.drawer.addEventListener('click', async (e) => {
        // Quantity Plus
        const plusBtn = e.target.closest('[data-cart-qty-plus]');
        if (plusBtn) {
          const key = plusBtn.dataset.itemKey;
          const currentQty = parseInt(plusBtn.dataset.currentQty, 10);
          await this.updateItemQuantity(key, currentQty + 1);
          return;
        }

        // Quantity Minus
        const minusBtn = e.target.closest('[data-cart-qty-minus]');
        if (minusBtn) {
          const key = minusBtn.dataset.itemKey;
          const currentQty = parseInt(minusBtn.dataset.currentQty, 10);
          await this.updateItemQuantity(key, Math.max(0, currentQty - 1));
          return;
        }

        // Remove button
        const removeBtn = e.target.closest('[data-cart-item-remove]');
        if (removeBtn) {
          const key = removeBtn.dataset.itemKey;
          await this.updateItemQuantity(key, 0);
          return;
        }
      });
    },

    async updateItemQuantity(itemKey, newQuantity) {
      try {
        const response = await fetch('/cart/change.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            id: itemKey,
            quantity: newQuantity
          })
        });

        if (response.ok) {
          const cart = await response.json();
          this.renderCart(cart);
        }
      } catch (err) {
        console.error('Failed to update cart item quantity:', err);
      }
    },

    async refresh() {
      try {
        const response = await fetch('/cart.js', {
          headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
          const cart = await response.json();
          this.renderCart(cart);
        }
      } catch (err) {
        console.error('Failed to fetch cart state:', err);
      }
    },

    async addItem(formData) {
      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const item = await response.json();
          Toast.show(`Added "${item.title}" to order draft!`);
          await this.refresh();
          this.open();
        } else {
          const err = await response.json();
          Toast.show(err.description || 'Could not add to cart');
        }
      } catch (error) {
        console.error('Add to cart failed:', error);
        Toast.show('An error occurred. Please try again.');
      }
    },

    renderCart(cart) {
      // 1. Update Cart Count Badge
      if (this.badgeElem) {
        this.badgeElem.textContent = cart.item_count;
        this.badgeElem.style.display = cart.item_count > 0 ? 'flex' : 'none';
      }

      // 2. Update Subtotal
      if (this.subtotalElem) {
        this.subtotalElem.textContent = formatMoney(cart.total_price);
      }

      // 3. Update Shipping Bar
      const threshold = (window.TapePro && window.TapePro.settings && window.TapePro.settings.freeShippingThreshold) || 99;
      const thresholdCents = threshold * 100;
      const currentTotal = cart.total_price;
      const percent = Math.min(100, Math.round((currentTotal / thresholdCents) * 100));

      if (this.shippingFill) {
        this.shippingFill.style.width = percent + '%';
      }

      if (this.shippingText) {
        if (currentTotal >= thresholdCents) {
          this.shippingText.innerHTML = `<strong>Free Freight Unlocked!</strong> Your order qualifies for free standard pallet/ground freight.`;
        } else {
          const diff = thresholdCents - currentTotal;
          this.shippingText.innerHTML = `Add <strong>${formatMoney(diff)}</strong> more for <strong>FREE Shipping</strong>`;
        }
      }

      // 4. Render items or empty state
      if (!this.itemsContainer) return;

      if (!cart.items || cart.items.length === 0) {
        this.itemsContainer.innerHTML = `
          <div class="cart-empty-state">
            <svg class="cart-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
            <h4 style="font-size:1.15rem; font-weight:700; margin-bottom:0.5rem; color:#0B192C;">Your Cart is Empty</h4>
            <p style="color:#64748B; font-size:0.9rem; margin-bottom:1.5rem;">Select from our premium industrial BOPP tape options to build your order.</p>
            <a href="${(window.TapePro && window.TapePro.routes && window.TapePro.routes.all_products_collection_url) || '/collections/all'}" class="btn btn-primary btn-sm" onclick="TapePro.cart.close()">Browse BOPP Tapes</a>
          </div>
        `;
        return;
      }

      const itemsHtml = cart.items.map(item => {
        const itemImage = item.image ? `<img src="${item.image}" alt="${item.title}" />` : `
          <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="#0B192C" stroke-width="4"/>
            <circle cx="24" cy="24" r="8" fill="#F59E0B"/>
          </svg>
        `;

        const variantTitle = item.variant_title ? `<div class="drawer-item-variant">${item.variant_title}</div>` : '';

        return `
          <div class="drawer-item" data-key="${item.key}">
            <div class="drawer-item-img">
              ${itemImage}
            </div>
            <div class="drawer-item-details">
              <div class="drawer-item-title">${item.product_title}</div>
              ${variantTitle}
              <div class="drawer-item-actions">
                <div class="drawer-qty-stepper">
                  <button class="drawer-qty-btn" type="button" data-cart-qty-minus data-item-key="${item.key}" data-current-qty="${item.quantity}">-</button>
                  <span class="drawer-qty-val">${item.quantity}</span>
                  <button class="drawer-qty-btn" type="button" data-cart-qty-plus data-item-key="${item.key}" data-current-qty="${item.quantity}">+</button>
                </div>
                <div class="drawer-item-price">${formatMoney(item.final_line_price)}</div>
                <button type="button" class="drawer-item-remove" data-cart-item-remove data-item-key="${item.key}" title="Remove item">
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      this.itemsContainer.innerHTML = itemsHtml;
    }
  };

  // Search Modal Controller
  const SearchModal = {
    modal: null,
    input: null,
    init() {
      this.modal = document.getElementById('SearchModal');
      this.input = document.getElementById('SearchModalInput');

      document.querySelectorAll('[data-search-modal-trigger]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          this.open();
        });
      });

      document.querySelectorAll('[data-search-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => this.close());
      });

      if (this.modal) {
        this.modal.addEventListener('click', (e) => {
          if (e.target === this.modal) this.close();
        });
      }
    },
    open() {
      if (!this.modal) return;
      this.modal.classList.add('active');
      if (this.input) {
        setTimeout(() => this.input.focus(), 150);
      }
    },
    close() {
      if (!this.modal) return;
      this.modal.classList.remove('active');
    }
  };

  // Product Page Variant Controller & Dynamic Pricing
  function initProductPage() {
    const productForm = document.querySelector('[data-product-form]');
    if (!productForm) return;

    const variantsDataElem = document.getElementById('ProductVariantsJson');
    let variants = [];
    if (variantsDataElem) {
      try {
        variants = JSON.parse(variantsDataElem.textContent);
      } catch (e) {
        console.error('Failed to parse product variants JSON', e);
      }
    }

    const priceElem = document.getElementById('ProductPriceDisplay');
    const comparePriceElem = document.getElementById('ProductComparePriceDisplay');
    const variantIdInput = document.getElementById('ProductSelectedVariantId');
    const addToCartBtn = document.getElementById('AddToCartBtn');
    const addToCartText = document.getElementById('AddToCartText');

    function getSelectedOptions() {
      const selected = [];
      const optionGroups = productForm.querySelectorAll('.product-options-group');
      if (optionGroups.length > 0) {
        optionGroups.forEach(group => {
          const checked = group.querySelector('.option-pill-input:checked');
          if (checked) {
            selected.push(checked.value);
          } else {
            const select = group.querySelector('.product-option-select');
            if (select) selected.push(select.value);
          }
        });
      }
      return selected;
    }

    function updateVariantState() {
      if (variants.length === 0) return;
      const selected = getSelectedOptions();

      // Find matching variant
      let currentVariant = null;
      if (variants.length === 1 && (!selected.length || variants[0].title === 'Default Title')) {
        currentVariant = variants[0];
      } else if (selected.length > 0) {
        currentVariant = variants.find(variant => {
          return variant.options.every((opt, idx) => opt === selected[idx]);
        });
      } else {
        currentVariant = variants[0];
      }

      if (currentVariant) {
        if (variantIdInput) variantIdInput.value = currentVariant.id;

        // Update Price
        if (priceElem) priceElem.textContent = formatMoney(currentVariant.price);

        // Update Compare at Price
        if (comparePriceElem) {
          if (currentVariant.compare_at_price && currentVariant.compare_at_price > currentVariant.price) {
            comparePriceElem.textContent = formatMoney(currentVariant.compare_at_price);
            comparePriceElem.style.display = 'inline';
          } else {
            comparePriceElem.style.display = 'none';
          }
        }

        // Update Stock / Button
        if (currentVariant.available) {
          if (addToCartBtn) addToCartBtn.disabled = false;
          if (addToCartText) addToCartText.textContent = (window.TapePro && window.TapePro.strings && window.TapePro.strings.addToCart) || 'Add to Cart';
        } else {
          if (addToCartBtn) addToCartBtn.disabled = true;
          if (addToCartText) addToCartText.textContent = (window.TapePro && window.TapePro.strings && window.TapePro.strings.soldOut) || 'Sold Out';
        }

        // Update active class in tier table
        const tierRows = document.querySelectorAll('.bulk-tiers-table tr');
        tierRows.forEach(row => row.classList.remove('active-tier'));
        if (tierRows.length > 1) {
          tierRows[1].classList.add('active-tier');
        }

        // Update URL query string without reloading
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.set('variant', currentVariant.id);
        window.history.replaceState({}, '', newUrl.toString());
      } else {
        if (addToCartBtn) addToCartBtn.disabled = true;
        if (addToCartText) addToCartText.textContent = (window.TapePro && window.TapePro.strings && window.TapePro.strings.unavailable) || 'Unavailable';
      }
    }

    // Bind Option Change Events
    productForm.querySelectorAll('.option-pill-input, .product-option-select').forEach(input => {
      input.addEventListener('change', () => {
        // Update label text if present
        const optionIndex = input.dataset.optionIndex;
        const valLabel = document.querySelector(`[data-option-selected-label="${optionIndex}"]`);
        if (valLabel) {
          valLabel.textContent = input.value;
        }
        updateVariantState();
      });
    });

    // Form Submit Event (Ajax Add to Cart)
    productForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(productForm);
      await CartDrawer.addItem(formData);
    });

    // Gallery Thumbnails
    const galleryMainImg = document.getElementById('GalleryMainImage');
    const thumbBtns = document.querySelectorAll('[data-gallery-thumb]');
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        thumbBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const newSrc = btn.dataset.fullSrc;
        if (galleryMainImg && newSrc) {
          galleryMainImg.setAttribute('src', newSrc);
        }
      });
    });

    // Initial update
    updateVariantState();
  }

  // Global Quantity Steppers for Single Page & Cart
  function initQuantitySteppers() {
    document.querySelectorAll('[data-qty-stepper]').forEach(stepper => {
      const input = stepper.querySelector('.qty-input');
      const minus = stepper.querySelector('[data-qty-minus]');
      const plus = stepper.querySelector('[data-qty-plus]');

      if (!input || !minus || !plus) return;

      minus.addEventListener('click', () => {
        const currentVal = parseInt(input.value, 10) || 1;
        if (currentVal > 1) {
          input.value = currentVal - 1;
          input.dispatchEvent(new Event('change'));
        }
      });

      plus.addEventListener('click', () => {
        const currentVal = parseInt(input.value, 10) || 1;
        input.value = currentVal + 1;
        input.dispatchEvent(new Event('change'));
      });
    });
  }

  // Accordion Controller
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const parent = trigger.closest('.accordion-item');
        if (parent) {
          parent.classList.toggle('active');
        }
      });
    });
  }

  // Mobile Navigation Drawer
  function initMobileNav() {
    const toggle = document.getElementById('MobileMenuToggle');
    const navDrawer = document.getElementById('MobileNavDrawer');
    const closeBtn = document.getElementById('MobileNavClose');
    const overlay = document.getElementById('MobileNavOverlay');

    if (!toggle || !navDrawer) return;

    function openNav() {
      navDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      navDrawer.classList.remove('active');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openNav);
    if (closeBtn) closeBtn.addEventListener('click', closeNav);
    if (overlay) overlay.addEventListener('click', closeNav);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('active')) {
        closeNav();
      }
    });
  }

  // Quick Ajax Add To Cart Buttons from Product Cards
  function initQuickAddButtons() {
    document.addEventListener('click', async (e) => {
      const quickBtn = e.target.closest('[data-quick-add-id]');
      if (!quickBtn) return;

      e.preventDefault();
      const variantId = quickBtn.dataset.quickAddId;
      const formData = new FormData();
      formData.append('id', variantId);
      formData.append('quantity', 1);

      quickBtn.classList.add('loading');
      await CartDrawer.addItem(formData);
      quickBtn.classList.remove('loading');
    });
  }

  // DOM Content Loaded Handler
  document.addEventListener('DOMContentLoaded', () => {
    Toast.init();
    CartDrawer.init();
    SearchModal.init();
    initProductPage();
    initQuantitySteppers();
    initAccordions();
    initMobileNav();
    initQuickAddButtons();

    // Expose global TapePro instance
    window.TapePro = Object.assign(window.TapePro || {}, {
      cart: CartDrawer,
      search: SearchModal,
      toast: Toast,
      formatMoney
    });
  });
})();
