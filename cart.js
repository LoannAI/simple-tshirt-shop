// Cart page: list items, update, remove, and checkout
(function(){
  const cartEl = document.getElementById('cart');
  const cartCountEl = document.getElementById('cartCount');
  const checkoutBtn = document.getElementById('checkoutBtn');

  function getCart() {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); }
    catch { return []; }
  }
  function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    render();
  }
  function updateCartCount(){
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = count;
  }

  function subtotal(cart){
    return cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  }

  function render(){
    const cart = getCart();
    if (!cart.length){
      cartEl.innerHTML = `
        <div class="card" style="padding:16px;">
          Votre panier est vide.
        </div>
      `;
      checkoutBtn.disabled = true;
      return;
    }
    checkoutBtn.disabled = false;
    cartEl.innerHTML = `
      ${cart.map((i, idx) => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}">
          <div class="meta">
            <strong>${i.name}</strong>
            <small>Taille: ${i.size}</small>
            <small>Prix unitaire: ${formatPrice(i.price)}</small>
          </div>
          <div class="controls">
            <input type="number" min="1" value="${i.qty}" data-idx="${idx}" class="qty-input" />
            <button class="btn danger" data-remove="${idx}">Supprimer</button>
          </div>
        </div>
      `).join('')}
      <div class="cart-summary">
        <strong>Total</strong>
        <div>${formatPrice(subtotal(cart))}</div>
      </div>
    `;

    cartEl.querySelectorAll('.qty-input').forEach(input => {
      input.addEventListener('change', () => {
        const idx = parseInt(input.dataset.idx, 10);
        const cart = getCart();
        cart[idx].qty = Math.max(1, parseInt(input.value || '1', 10));
        setCart(cart);
      });
    });
    cartEl.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.remove, 10);
        const cart = getCart();
        cart.splice(idx, 1);
        setCart(cart);
      });
    });
  }

  async function checkout(){
    // Fallback demo checkout (no server): just show a summary.
    // Real checkout: POST to your serverless function to create a Stripe Checkout Session.
    const useDemo = false; // set to true to keep the demo alert

    if (useDemo){
      const total = formatPrice(subtotal(getCart()));
      alert(`(Démo) Paiement simulé — total ${total}`);
      return;
    }

    try {
      const cart = getCart();
      // Build payload with Stripe Price IDs and quantities
      const lineItems = cart
        .filter(i => !!i.stripePriceId && i.qty > 0)
        .map(i => ({ price: i.stripePriceId, quantity: i.qty }));

      if (!lineItems.length){
        alert("Configurez Stripe (price IDs) avant d'activer le paiement.");
        return;
      }

      // Choose your path: Netlify or Vercel (uncomment the one you deploy)
      const endpoint = "/.netlify/functions/create-checkout-session"; // Netlify
      // const endpoint = "/api/create-checkout-session"; // Vercel

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineItems })
      });
      if (!res.ok){
        const text = await res.text();
        throw new Error(text || "Erreur réseau");
      }
      const { url } = await res.json();
      if (!url) throw new Error("URL de paiement manquante");
      // Optionally clear cart after redirect succeeds (handled on success page normally)
      window.location.href = url;
    } catch (err){
      console.error(err);
      alert("Impossible de démarrer le paiement. Vérifiez la configuration Stripe.");
    }
  }

  updateCartCount();
  render();
  checkoutBtn.addEventListener('click', checkout);
})();