 const apiURL = "https://68b03acd3b8db1ae9c033d61.mockapi.io/uzum";
  const products = [];

 
  async function fetchProducts() {
    try {
      const response = await fetch(apiURL);
      const data = await response.json();

      data.forEach(item => {
        products.push({
          id: item.id,
          img: item.img,
          title: item.title,
          price: Number(item.price),
          rate: item.rate
        });
      });

      renderProducts();
    } catch (error) {
      console.error('Ma\'lumotlarni olishda xatolik:', error);
    }
  }


  document.addEventListener('DOMContentLoaded', () => {
  const cartContainer = document.getElementById('cart-container');
  const totalPriceElem = document.getElementById('total-price');
  const cartSummary = document.getElementById('cart-summary');

  function updateTotalPrice() {
    let total = 0;

    cartContainer.querySelectorAll('.product-price').forEach((priceElem, idx) => {
      const price = Number(priceElem.dataset.price);
      const quantityElem = cartContainer.querySelectorAll('.product-quantity')[idx];
      const quantity = Number(quantityElem.textContent);

      total += price * quantity;
    });

    totalPriceElem.textContent = total.toLocaleString();
    cartSummary.style.display = total > 0 ? 'block' : 'none';
  }

  cartContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('increase-btn') || e.target.classList.contains('decrease-btn')) {
      const card = e.target.closest('div.flex.flex-col.items-center');
      if (!card) return;

      const quantityElem = card.querySelector('.product-quantity');
      let quantity = Number(quantityElem.textContent);

      if (e.target.classList.contains('increase-btn')) {
        quantity++;
      } else if (e.target.classList.contains('decrease-btn')) {
        if (quantity > 1) quantity--;
      }

      quantityElem.textContent = quantity;
      updateTotalPrice();
    }
  });

  // Dastlabki total narxni yangilash
  updateTotalPrice();
});





 
  function renderProducts() {
    const container = document.getElementById('product-container');
    if (!container) {
      console.error('Element with id "product-container" topilmadi.');
      return;
    }

    container.innerHTML = ''; 

    products.forEach(product => {
      const monthly = Math.round(product.price / 12);

      const card = document.createElement('div');
      card.className = 'flex flex-col items-center border p-4 rounded shadow bg-white';

   card.innerHTML = `
  <img src="${product.img}" alt="${product.title}" class="w-52 h-52 object-cover rounded"/>

  <div class="text-purple-700 text-lg font-semibold mt-2">
    ${product.price.toLocaleString()} <span class="text-sm">so'm</span>
  </div>

  <div class="bg-yellow-300 text-black inline-block text-xs font-semibold px-2 py-1 rounded mt-1">
    ${monthly.toLocaleString()} so’m/oyiga
  </div>

  <p class="text-sm text-center text-gray-800 mt-2">${product.title}</p>

  <div class="flex items-center text-sm text-gray-600 mt-1">
    <span class="text-yellow-500">★ ${product.rate}</span>
    <span class="ml-2">| 6 ta fikrlar</span>
  </div>

  <button class="mt-3 w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition" id ="korzina">
    Savatga qo'shish
  </button>
`;

      container.appendChild(card);
    });
  }


function renderProducts() {
  const container = document.getElementById('product-container');
  if (!container) {
    console.error('Element with id "product-container" topilmadi.');
    return;
  }

  container.innerHTML = ''; 

  products.forEach(product => {
    const monthly = Math.round(product.price / 12);

    const card = document.createElement('div');
    card.className = 'flex flex-col items-center border p-4 rounded shadow bg-white';

    card.innerHTML = `
      <img src="${product.img}" alt="${product.title}" class="w-52 h-52 object-cover rounded"/>
      <div class="text-purple-700 text-lg font-semibold mt-2">
        ${product.price.toLocaleString()} <span class="text-sm">so'm</span>
      </div>
      <div class="bg-yellow-300 text-black inline-block text-xs font-semibold px-2 py-1 rounded mt-1">
        ${monthly.toLocaleString()} so’m/oyiga
      </div>
      <p class="text-sm text-center text-gray-800 mt-2">${product.title}</p>
      <div class="flex items-center text-sm text-gray-600 mt-1">
        <span class="text-yellow-500">★ ${product.rate}</span>
        <span class="ml-2">| 6 ta fikrlar</span>
      </div>
      <button class="korzina-btn mt-3 w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
        Savatga qo'shish
      </button>
    `;

    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();

  let count = 0;
  const container = document.getElementById('product-container');
  const countDisplay = document.getElementById('count');

  container.addEventListener('click', (event) => {
    if (event.target.classList.contains('korzina-btn')) {
      count++;
      console.log(count);
      if (countDisplay) {
        countDisplay.innerHTML = count;
      }
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();

  const container = document.getElementById('product-container');

  container.addEventListener('click', (event) => {
    if (event.target.classList.contains('korzina-btn')) {
      const card = event.target.closest('div'); 
      const img = card.querySelector('img').src;
      const title = card.querySelector('p').innerText;
      const price = card.querySelector('.text-purple-700').innerText;
      const rate = card.querySelector('.text-yellow-500').innerText;

      const product = {
        img,
        title,
        price,
        rate
      };

     
      let cart = JSON.parse(localStorage.getItem('cart')) || [];

      
      cart.push(product);

     
      localStorage.setItem('cart', JSON.stringify(cart));

     
      window.location.href = 'korzina.html';
    }
  });
});

let kor = document.getElementById('kor');
kor.onclick = function() {
  window.location.href = 'korzina.html';
};