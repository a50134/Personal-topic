document.addEventListener('DOMContentLoaded', () => {
  const productWrap = document.querySelector('.productWrap');
  const cartList = document.getElementById('cartList'); // for modal
  const clearCartBtn = document.getElementById('clearCart'); // for modal
  const cartModalEl = document.getElementById('cartModal');
  const cartModal = cartModalEl ? new bootstrap.Modal(cartModalEl) : null;

  const tbody = document.querySelector('.shoppingCart-table tbody'); // for cart.html
  const totalEl = document.querySelector('.total');
  const discardAllBtn = document.querySelector('.discardAllBtn');

  // 加入購物車（商品頁）
  if (productWrap) {
    productWrap.addEventListener('click', e => {
      if (e.target.classList.contains('btn-primary')) {
        e.preventDefault();

        const cardBody = e.target.closest('.card-body');
        const title = cardBody.querySelector('.card-title').textContent.trim();
        const category = cardBody.querySelector('p').textContent.trim();
        const priceText = cardBody.querySelector('.card-text').textContent.trim();
        const price = parseInt(priceText.replace(/[^\d]/g, ''));
        const img = cardBody.parentElement.querySelector('img').src;

        const product = { title, category, price, img };

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));

        if (cartModal) {
          renderModalCart();
          cartModal.show();
        } else {
          alert(`✅ 已將「${title}」加入購物車！`);
        }
      }
    });
  }

  // 渲染購物車（modal）
  function renderModalCart() {
    if (!cartList) return;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartList.innerHTML = '';

    if (cart.length === 0) {
      cartList.innerHTML = '<li class="list-group-item text-center">購物車是空的</li>';
      return;
    }

    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `
        <div>
          <strong>${item.title}</strong><br>
          <small>${item.category}｜NT$${item.price}</small>
        </div>
        <button class="btn btn-sm btn-outline-danger" data-index="${index}">移除</button>
      `;
      cartList.appendChild(li);
    });
  }

  // 移除單一商品（modal）
  if (cartList) {
    cartList.addEventListener('click', e => {
      if (e.target.tagName === 'BUTTON') {
        const index = e.target.dataset.index;
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderModalCart();
      }
    });
  }

  // 清空購物車（modal）
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      localStorage.removeItem('cart');
      renderModalCart();
    });
  }

  // 渲染購物車頁面（cart.html）
  function renderCartPage() {
    if (!tbody || !totalEl) return;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    tbody.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      const emptyRow = document.createElement('tr');
      emptyRow.innerHTML = `<td colspan="5" class="text-center">購物車是空的</td>`;
      tbody.appendChild(emptyRow);
      totalEl.textContent = 'NT$0';
      return;
    }

    cart.forEach((item, index) => {
      const quantity = item.quantity || 1;
      const subtotal = item.price * quantity;
      total += subtotal;

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.title}</td>
        <td>NT$${item.price}</td>
        <td>${quantity}</td>
        <td>NT$${subtotal}</td>
        <td><button class="btn btn-sm btn-outline-danger remove-btn" data-index="${index}">刪除</button></td>
      `;
      tbody.appendChild(row);
    });

    totalEl.textContent = `NT$${total}`;
  }

  // 移除單一商品（cart.html）
  if (tbody) {
    tbody.addEventListener('click', e => {
      if (e.target.classList.contains('remove-btn')) {
        const index = e.target.dataset.index;
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartPage();
      }
    });
  }

  // 清空購物車（cart.html）
  if (discardAllBtn) {
    discardAllBtn.addEventListener('click', e => {
      e.preventDefault();
      localStorage.removeItem('cart');
      location.reload();
    });
  }

  // 初始化
  renderModalCart();
  renderCartPage();
});



document.addEventListener('DOMContentLoaded', () => {
  const select = document.querySelector('.productSelect');
  const productCards = document.querySelectorAll('.productWrap .col');

  select.addEventListener('change', () => {
    const selectedCategory = select.value;

    productCards.forEach(card => {
      const categoryText = card.querySelector('.card-body p').textContent.trim();

      if (selectedCategory === 'all' || categoryText === selectedCategory) {
        card.style.display = 'block'; // 顯示
      } else {
        card.style.display = 'none'; // 隱藏
      }
    });
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCountEl.textContent = cart.length;
    cartCountEl.style.display = cart.length > 0 ? 'inline-block' : 'none';
  }
});