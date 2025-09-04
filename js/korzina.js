    const container = document.getElementById('cart-container');
    const summaryBox = document.getElementById('cart-summary');
    const totalPriceEl = document.getElementById('total-price');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

   
    cart = cart.map(item => {
      if (!item.count) item.count = 1;
      return item;
    });

    function saveCart() {
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    function renderCart() {
      container.innerHTML = '';

      if (cart.length === 0) {
        container.innerHTML = '<p class="text-center text-lg">Savat bo‘sh</p>';
        summaryBox.classList.add('hidden');
        return;
      }

      cart.forEach((item, index) => {
        const priceNum = parseInt(item.price.replace(/\D/g, '')) || 0;
        const monthly = Math.round(priceNum / 12);
        const totalPrice = priceNum * item.count;

        const card = document.createElement('div');
        card.className = 'flex flex-col items-center border p-4 rounded shadow bg-white';

        card.innerHTML = `
          <img src="${item.img}" alt="${item.title}" class="w-52 h-52 object-cover rounded"/>
          <div class="text-purple-700 text-lg font-semibold mt-2">
            ${totalPrice.toLocaleString()} <span class="text-sm">so'm</span>
          </div>
          <div class="bg-yellow-300 text-black inline-block text-xs font-semibold px-2 py-1 rounded mt-1">
            ${(monthly * item.count).toLocaleString()} so’m/oyiga
          </div>
          <p class="text-sm text-center text-gray-800 mt-2">${item.title}</p>
          <div class="flex items-center text-sm text-gray-600 mt-1">
            <span class="text-yellow-500">★ ${item.rate}</span>
            <span class="ml-2">| 6 ta fikrlar</span>
          </div>

          <div class="flex items-center gap-2 mt-4">
            <button data-index="${index}" class="decrease bg-gray-300 px-3 py-1 rounded "><i class="fa-solid fa-minus"></i>

        </button>
            <span class="font-semibold">${item.count}</span>
            <button data-index="${index}" class="increase bg-gray-300 px-3 py-1 rounded text-lg"><i class="fa-solid fa-plus"></i></button>
          </div>

          <button data-index="${index}" class="delete mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
           <i class="fa-solid fa-trash"></i>
          </button>
        `;

        container.appendChild(card);
      });

     
      const total = cart.reduce((sum, item) => {
        const price = parseInt(item.price.replace(/\D/g, '')) || 0;
        return sum + (price * item.count);
      }, 0);

      totalPriceEl.textContent = total.toLocaleString();
      summaryBox.classList.remove('hidden');
    }

   
    container.addEventListener('click', (event) => {
      const index = event.target.getAttribute('data-index');

      if (event.target.classList.contains('increase')) {
        cart[index].count++;
        saveCart();
        renderCart();
      }

      if (event.target.classList.contains('decrease')) {
        if (cart[index].count > 1) {
          cart[index].count--;
        } else {
          cart.splice(index, 1);
        }
        saveCart();
        renderCart();
      }

      if (event.target.classList.contains('delete')) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
      }
    });

    
    document.getElementById('order-button').addEventListener('click', () => {
      window.location.href = 'zakaz.html';
    });

    
    renderCart();