// Data
const menuItems = [
  {
    name: "Margherita Pizza",
    description: "Classic pizza with fresh tomatoes, mozzarella, and basil",
    price: 12.99,
    category: "mains"
  },
  {
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with Caesar dressing and croutons",
    price: 8.49,
    category: "appetizers"
  },
  {
    name: "Spaghetti Carbonara",
    description: "Pasta with creamy sauce, pancetta, and parmesan cheese",
    price: 14.99,
    category: "mains"
  },
  {
    name: "Grilled Chicken Sandwich",
    description: "Juicy grilled chicken breast with lettuce, tomato, and mayo",
    price: 10.99,
    category: "mains"
  },
  {
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a gooey molten center",
    price: 7.49,
    category: "desserts"
  },
  {
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter and herbs",
    price: 5.99,
    category: "appetizers"
  },
  {
    name: "Fresh Lemonade",
    description: "Homemade lemonade with fresh mint",
    price: 4.99,
    category: "drinks"
  },
  {
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee and mascarpone",
    price: 8.99,
    category: "desserts"
  },
  {
    name: "Iced Coffee",
    description: "Cold brew coffee with cream and vanilla",
    price: 5.49,
    category: "drinks"
  }
];

let cart = [];
let currentCategory = 'all';
let searchTerm = '';

// DOM elements references
let searchInput;
let menuGrid;
let cartItems;
let cartTotal;
let checkoutBtn;

// Create UI
function createUI() {
  const app = document.getElementById('app');

  // Container
  const container = document.createElement('div');
  container.classList.add('container');

  // Header
  const header = document.createElement('header');
  const h1 = document.createElement('h1');
  h1.textContent = '🍽️ Delicious Food Menu';
  const p = document.createElement('p');
  p.textContent = 'Browse our selection of tasty dishes';
  header.appendChild(h1);
  header.appendChild(p);

  // Search
  const searchContainer = document.createElement('div');
  searchContainer.classList.add('search-container');
  searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.id = 'search';
  searchInput.placeholder = 'Search for dishes...';
  searchContainer.appendChild(searchInput);

  // Categories
  const categories = document.createElement('div');
  categories.classList.add('categories');
  const categoryNames = ['all', 'appetizers', 'mains', 'desserts', 'drinks'];
  categoryNames.forEach(cat => {
    const btn = document.createElement('button');
    btn.classList.add('category-btn');
    if (cat === 'all') btn.classList.add('active');
    btn.dataset.category = cat;
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    categories.appendChild(btn);
  });

  // Menu Grid
  menuGrid = document.createElement('div');
  menuGrid.classList.add('menu-grid');
  menuGrid.id = 'menu-grid';

  // Cart Section
  const cartSection = document.createElement('div');
  cartSection.classList.add('cart-section');
  const cartH2 = document.createElement('h2');
  cartH2.textContent = '🛒 Your Order';
  cartItems = document.createElement('div');
  cartItems.classList.add('cart-items');
  cartItems.id = 'cart-items';
  cartItems.innerHTML = '<p>Your cart is empty</p>';
  cartTotal = document.createElement('div');
  cartTotal.classList.add('cart-total');
  cartTotal.id = 'cart-total';
  cartTotal.textContent = 'Total: $0.00';
  checkoutBtn = document.createElement('button');
  checkoutBtn.classList.add('checkout-btn');
  checkoutBtn.id = 'checkout-btn';
  checkoutBtn.textContent = 'Checkout';

  cartSection.appendChild(cartH2);
  cartSection.appendChild(cartItems);
  cartSection.appendChild(cartTotal);
  cartSection.appendChild(checkoutBtn);

  // Append all
  container.appendChild(header);
  container.appendChild(searchContainer);
  container.appendChild(categories);
  container.appendChild(menuGrid);
  container.appendChild(cartSection);

  app.appendChild(container);
}

// Render Menu
function renderMenu() {
  menuGrid.innerHTML = '';

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredItems.length === 0) {
    const noItems = document.createElement('p');
    noItems.style.textAlign = 'center';
    noItems.style.gridColumn = '1/-1';
    noItems.style.color = '#666';
    noItems.textContent = 'No items found matching your criteria';
    menuGrid.appendChild(noItems);
    return;
  }

  filteredItems.forEach((item, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('menu-item');

    const itemName = document.createElement('h3');
    itemName.classList.add('item-name');
    itemName.textContent = item.name;

    const itemDesc = document.createElement('p');
    itemDesc.classList.add('item-desc');
    itemDesc.textContent = item.description;

    const itemPrice = document.createElement('div');
    itemPrice.classList.add('item-price');
    itemPrice.textContent = `$${item.price.toFixed(2)}`;

    const addBtn = document.createElement('button');
    addBtn.classList.add('add-to-cart');
    addBtn.textContent = 'Add to Cart';
    addBtn.onclick = () => addToCart(menuItems.indexOf(item));

    itemDiv.appendChild(itemName);
    itemDiv.appendChild(itemDesc);
    itemDiv.appendChild(itemPrice);
    itemDiv.appendChild(addBtn);

    menuGrid.appendChild(itemDiv);
  });
}

// Add to Cart
function addToCart(itemIndex) {
  const item = menuItems[itemIndex];
  const existingItem = cart.find(cartItem => cartItem.name === item.name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCart();

  // Feedback on button
  const buttons = document.querySelectorAll('.add-to-cart');
  const filteredIndex = menuItems.filter(it => {
    const matchesCategory = currentCategory === 'all' || it.category === currentCategory;
    const matchesSearch = it.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         it.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }).indexOf(item);

  if (buttons[filteredIndex]) {
    const button = buttons[filteredIndex];
    button.textContent = 'Added!';
    button.style.background = '#27ae60';

    setTimeout(() => {
      button.textContent = 'Add to Cart';
      button.style.background = '#ff6b6b';
    }, 1000);
  }
}

// Update Cart
function updateCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty</p>';
    cartTotal.textContent = 'Total: $0.00';
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItemDiv = document.createElement('div');
    cartItemDiv.classList.add('cart-item');

    const itemInfo = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = item.name;
    const br = document.createElement('br');
    const small = document.createElement('small');
    small.textContent = `$${item.price.toFixed(2)} × ${item.quantity}`;
    itemInfo.appendChild(strong);
    itemInfo.appendChild(br);
    itemInfo.appendChild(small);

    const itemPriceDiv = document.createElement('div');
    itemPriceDiv.textContent = `$${itemTotal.toFixed(2)}`;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = '×';
    removeBtn.style.marginLeft = '10px';
    removeBtn.style.background = '#ff4757';
    removeBtn.style.color = 'white';
    removeBtn.style.border = 'none';
    removeBtn.style.padding = '2px 8px';
    removeBtn.style.borderRadius = '3px';
    removeBtn.style.cursor = 'pointer';
    removeBtn.onclick = () => removeFromCart(index);
    itemPriceDiv.appendChild(removeBtn);

    cartItemDiv.appendChild(itemInfo);
    cartItemDiv.appendChild(itemPriceDiv);

    cartItems.appendChild(cartItemDiv);
  });

  cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Setup Event Listeners
function setupEventListeners() {
  // Category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderMenu();
    });
  });

  // Search
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderMenu();
  });

  // Checkout
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order! Total: $${total.toFixed(2)}\nYour food will be ready soon!`);
    cart = [];
    updateCart();
  });
}

// Initialize
createUI();
renderMenu();
setupEventListeners();

