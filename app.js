// Shop listing & add-to-cart logic
(function(){
  const productsEl = document.getElementById('products');
  const yearEl = document.getElementById('year');
  const cartCountEl = document.getElementById('cartCount');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function getCart() {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); }
    catch { return []; }
  }
  function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
  }
  function updateCartCount(){
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = count;
  }

  function renderProducts(){
    if (!productsEl) return;
    productsEl.innerHTML = PRODUCTS.map(p => `
      <article class="card" data-id="\${p.id}">
        <img src="\${p.image}" alt="\${p.name}">
        <div class="content">
          <div>
            <h3>\${p.name}</h3>
            <p>\${p.description}</p>
          </div>
          <div class="price">
            <span class="current">\${formatPrice(p.price)}</span>
            \${p.oldPrice ? `<span class="old">\${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <div class="badges">
            <span class="badge">Coton bio</span>
            <span class="badge">Expédition 48h</span>
          </div>
          <div class="size-row" data-role="sizes">
            \${p.sizes.map(s => `<button class="size" data-size="\${s}">\${s}</button>`).join('')}
          </div>
          <div class="qty-row">
            <input class="qty" type="number" min="1" value="1" />
            <button class="btn primary" data-role="add">Ajouter au panier</button>
          </div>
        </div>
      </article>
    `).join('');

    // interactions
    productsEl.querySelectorAll('.card').forEach(card => {
      let selectedSize = null;
      card.querySelectorAll('.size').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedSize = btn.dataset.size;
          card.querySelectorAll('.size').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
      const qtyInput = card.querySelector('.qty');
      card.querySelector('[data-role="add"]').addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        const product = PRODUCTS.find(p => p.id === id);
        const qty = Math.max(1, parseInt(qtyInput.value || '1', 10));
        if (!selectedSize) { alert('Choisissez une taille.'); return; }
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: selectedSize,
          qty,
          stripePriceId: product.stripePriceId
        });
      });
    });
  }

  function addToCart(item){
    const cart = getCart();
    const key = i => `${i.id}-${i.size}`;
    const existing = cart.find(i => key(i) === key(item));
    if (existing) existing.qty += item.qty;
    else cart.push(item);
    setCart(cart);
    // micro animation
    alert('Ajouté au panier ✓');
  }

  updateCartCount();
  renderProducts();
})();
