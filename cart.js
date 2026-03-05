/* ========================================
   COZIEST — Shared Cart (localStorage)
   ======================================== */

const CoziestCart = (() => {
  const STORAGE_KEY = 'coziest-cart';

  function get() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }

  function save(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateBadge();
    document.dispatchEvent(new Event('cart-updated'));
  }

  function add(name, price, image) {
    const cart = get();
    const existing = cart.find(i => i.name === name);
    if (existing) { existing.qty += 1; }
    else { cart.push({ name, price: parseFloat(price), image, qty: 1 }); }
    save(cart);
    showToast(name);
  }

  function remove(index) {
    const cart = get();
    cart.splice(index, 1);
    save(cart);
  }

  function changeQty(index, delta) {
    const cart = get();
    if (!cart[index]) return;
    cart[index].qty = Math.max(1, cart[index].qty + delta);
    save(cart);
  }

  function clear() { save([]); }

  function count() {
    return get().reduce((s, i) => s + i.qty, 0);
  }

  function total() {
    return get().reduce((s, i) => s + i.price * i.qty, 0);
  }

  /* floating badge on cart icons */
  function updateBadge() {
    document.querySelectorAll('.cart-count').forEach(el => {
      const c = count();
      el.textContent = c;
      el.style.display = c > 0 ? 'flex' : 'none';
    });
  }

  /* toast notification */
  function showToast(name) {
    let toast = document.getElementById('coz-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'coz-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = `✓ ${name} added to cart`;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  /* init badge on load */
  document.addEventListener('DOMContentLoaded', updateBadge);

  return { get, add, remove, changeQty, clear, count, total, updateBadge };
})();
