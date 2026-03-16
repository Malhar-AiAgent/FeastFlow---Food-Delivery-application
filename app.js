document.addEventListener('DOMContentLoaded', () => {

    // --- STATE MANAGEMENT ---
    let cart = [];
    let restaurants = [];
    let currentCustomerId = 1001;
    const API_BASE_URL = 'http://localhost:8080/api';

    // --- DOM ELEMENTS ---
    const appName = document.getElementById('appName');
    const searchBar = document.getElementById('search-bar');
    const categoryList = document.getElementById('category-list');
    const restaurantListView = document.getElementById('restaurant-list-view');
    const restaurantDetailView = document.getElementById('restaurant-detail-view');
    const restaurantListContainer = document.getElementById('restaurant-list');
    const restaurantDetailsContent = document.getElementById('restaurant-details-content');
    const backToRestaurantsBtn = document.getElementById('back-to-restaurants');
    const cartIconContainer = document.getElementById('cart-icon-container');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartItemCountEl = document.getElementById('cart-item-count');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const overlay = document.getElementById('overlay');
    const notification = document.getElementById('notification');

    // --- RENDER FUNCTIONS ---
    const renderCategories = () => {
        categoryList.innerHTML = MOCK_CATEGORIES.map(cat => `
            <div class="category-card cursor-pointer group" data-category="${cat.name}">
                <div class="rounded-lg overflow-hidden shadow-sm">
                    <img src="${cat.image}" alt="${cat.name}" class="category-image w-full h-24 object-cover transition-transform duration-300 group-hover:scale-105">
                </div>
                <p class="text-center font-semibold mt-2 text-gray-700">${cat.name}</p>
            </div>
        `).join('');
    };

    const renderRestaurantList = (restaurantsToRender) => {
        if (restaurantsToRender.length === 0) {
            restaurantListContainer.innerHTML = `<p class="text-gray-600 col-span-full text-center">No restaurants found. Try a different search.</p>`;
            return;
        }
        restaurantListContainer.innerHTML = restaurantsToRender.map(res => `
            <div class="restaurant-card bg-white rounded-xl shadow-md overflow-hidden transform hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer fade-in" data-restaurant-id="${res.id}">
                <div class="relative">
                    <img src="${res.imageUrl}" alt="${res.name}" class="restaurant-image w-full h-48 object-cover transition-transform duration-300">
                    <div class="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white px-2 py-1 text-sm font-semibold rounded-tr-lg">${res.deliveryTime}</div>
                </div>
                <div class="p-4">
                    <div class="flex justify-between items-start">
                        <h3 class="text-xl font-bold text-gray-900">${res.name}</h3>
                        <div class="flex items-center bg-green-600 text-white px-2 py-0.5 rounded-md text-sm font-bold">
                            ${res.rating} <i data-lucide="star" class="w-3 h-3 ml-1 fill-white"></i>
                        </div>
                    </div>
                    <p class="text-gray-500 text-sm mt-1">${res.cuisine}</p>
                    <p class="text-gray-500 text-sm mt-2">${res.priceForTwo}</p>
                </div>
            </div>
        `).join('');
        lucide.createIcons();
    };
    
    const renderRestaurantDetail = (restaurant) => {
        let menuHtml = restaurant.menu.map(item => `
            <div class="flex justify-between items-center py-5 border-b last:border-b-0">
                <div class="flex-1 pr-4">
                    <h4 class="font-bold text-lg text-gray-800">${item.name}</h4>
                    <p class="text-gray-500 text-sm my-1">₹${item.price.toFixed(2)}</p>
                    <p class="text-gray-600 text-sm">${item.description}</p>
                </div>
                <div class="relative">
                    <img src="${restaurant.imageUrl}" alt="${item.name}" class="w-28 h-28 object-cover rounded-lg shadow-sm">
                     <button class="add-to-cart-btn absolute -bottom-3 left-1/2 -translate-x-1/2 text-orange-600 font-bold bg-white border-2 border-orange-200 rounded-lg px-6 py-2 hover:bg-orange-50 transition-colors duration-300 shadow-md" data-item-id="${item.id}">ADD</button>
                </div>
            </div>
        `).join('');

        restaurantDetailsContent.innerHTML = `
            <div class="bg-white p-6 rounded-2xl shadow-lg">
                <div class="flex flex-col md:flex-row gap-8">
                    <img src="${restaurant.imageUrl}" alt="${restaurant.name}" class="w-full md:w-1/3 h-64 object-cover rounded-xl">
                    <div class="flex-1">
                        <h2 class="text-5xl font-extrabold text-gray-900">${restaurant.name}</h2>
                        <p class="text-gray-600 mt-2 text-lg">${restaurant.cuisine}</p>
                        <div class="flex items-center mt-4 text-lg text-gray-700 gap-4">
                            <span class="flex items-center gap-1 font-semibold"><i data-lucide="star" class="w-5 h-5 text-green-600 fill-current"></i> ${restaurant.rating}</span>
                            <span class="flex items-center gap-1 font-semibold"><i data-lucide="clock" class="w-5 h-5 text-gray-500"></i> ${restaurant.deliveryTime}</span>
                        </div>
                    </div>
                </div>
                <div class="mt-10">
                    <h3 class="text-3xl font-bold text-gray-800 mb-2 border-b-2 border-gray-100 pb-2">Menu</h3>
                    ${menuHtml}
                </div>
            </div>
        `;
        lucide.createIcons();
    };

    const renderCart = () => {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="text-center py-10">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-4150963-3427892.png" class="mx-auto w-48 h-48">
                    <h4 class="mt-4 font-bold text-xl">Your cart is empty</h4>
                    <p class="text-gray-500">Looks like you haven't added anything yet.</p>
                </div>
            `;
            placeOrderBtn.disabled = true;
        } else {
            cartItemsContainer.innerHTML = cart.map(cartItem => `
                <div class="flex items-center justify-between py-4">
                    <div class="flex-1">
                        <p class="font-semibold text-gray-800">${cartItem.foodItem.name}</p>
                        <p class="text-sm text-gray-500">₹${cartItem.foodItem.price.toFixed(2)}</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <button class="update-quantity-btn w-7 h-7 bg-gray-200 rounded-md font-bold text-gray-700 hover:bg-gray-300" data-item-id="${cartItem.foodItem.id}" data-change="-1">-</button>
                        <span class="font-bold w-6 text-center">${cartItem.quantity}</span>
                        <button class="update-quantity-btn w-7 h-7 bg-gray-200 rounded-md font-bold text-gray-700 hover:bg-gray-300" data-item-id="${cartItem.foodItem.id}" data-change="1">+</button>
                    </div>
                    <p class="font-bold w-20 text-right">₹${(cartItem.foodItem.price * cartItem.quantity).toFixed(2)}</p>
                </div>
            `).join('');
            placeOrderBtn.disabled = false;
        }

        const total = cart.reduce((sum, item) => sum + item.foodItem.price * item.quantity, 0);
        cartTotalEl.textContent = `₹${total.toFixed(2)}`;
        
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItemCountEl.textContent = totalItems;
        cartItemCountEl.classList.toggle('hidden', totalItems === 0);
    };

    // --- UI LOGIC ---
    const showView = (viewId) => {
        restaurantListView.classList.toggle('hidden', viewId !== 'restaurant-list-view');
        restaurantDetailView.classList.toggle('hidden', viewId !== 'restaurant-detail-view');
        window.scrollTo(0, 0);
    };

    const toggleCart = (show) => {
        overlay.classList.toggle('hidden', !show);
        cartSidebar.classList.toggle('translate-x-full', !show);
    };
    
    const showNotification = () => {
        notification.classList.remove('opacity-0', 'translate-y-2');
        lucide.createIcons();
        setTimeout(() => {
            notification.classList.add('opacity-0', 'translate-y-2');
        }, 2000);
    }
    
    // --- EVENT HANDLERS ---
    restaurantListContainer.addEventListener('click', (e) => {
        const card = e.target.closest('[data-restaurant-id]');
        if (card) {
            const restaurantId = card.dataset.restaurantId;
            const selectedRestaurant = restaurants.find(r => r.id == restaurantId);
            if (selectedRestaurant) {
                renderRestaurantDetail(selectedRestaurant);
                showView('restaurant-detail-view');
            }
        }
    });
    
    backToRestaurantsBtn.addEventListener('click', () => showView('restaurant-list-view'));
    appName.addEventListener('click', () => showView('restaurant-list-view'));

    restaurantDetailsContent.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const itemId = e.target.dataset.itemId;
            handleAddToCart(itemId);
        }
    });

    cartIconContainer.addEventListener('click', () => toggleCart(true));
    closeCartBtn.addEventListener('click', () => toggleCart(false));
    overlay.addEventListener('click', () => toggleCart(false));
    
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('update-quantity-btn')) {
            const itemId = e.target.dataset.itemId;
            const change = parseInt(e.target.dataset.change);
            handleUpdateQuantity(itemId, change);
        }
    });
    
    placeOrderBtn.addEventListener('click', handlePlaceOrder);
    
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredRestaurants = restaurants.filter(r => 
            r.name.toLowerCase().includes(searchTerm) || 
            r.cuisine.toLowerCase().includes(searchTerm)
        );
        renderRestaurantList(filteredRestaurants);
    });

    categoryList.addEventListener('click', (e) => {
        const card = e.target.closest('[data-category]');
        if (card) {
            const category = card.dataset.category.toLowerCase();
            searchBar.value = category;
            const filteredRestaurants = restaurants.filter(r => 
                r.cuisine.toLowerCase().includes(category)
            );
            renderRestaurantList(filteredRestaurants);
            window.scrollTo({
                top: document.getElementById('restaurant-list').offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });


    // --- BUSINESS LOGIC & API CALLS ---
    const handleAddToCart = (itemId) => {
        const restaurant = restaurants.find(r => r.menu.some(item => item.id == itemId));
        const foodItem = restaurant.menu.find(item => item.id == itemId);

        if (cart.length > 0 && cart[0].foodItem.restaurant.id !== restaurant.id) {
            if(!confirm("Your cart has items from another restaurant. Start a new cart with this item?")) {
                return;
            }
            cart = [];
        }

        const existingItem = cart.find(item => item.foodItem.id == itemId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ foodItem, quantity: 1 });
        }
        
        showNotification();
        renderCart();
    };
    
    const handleUpdateQuantity = (itemId, change) => {
        const cartItemIndex = cart.findIndex(item => item.foodItem.id == itemId);
        if (cartItemIndex > -1) {
            cart[cartItemIndex].quantity += change;
            if (cart[cartItemIndex].quantity <= 0) {
                cart.splice(cartItemIndex, 1);
            }
        }
        renderCart();
    };

    async function handlePlaceOrder() {
        if (cart.length === 0) return;
        
        // This is a DEMO alert. The code to connect to backend is below.
        alert(`Order placed successfully for customer ${currentCustomerId}!\nTotal Amount: ${cartTotalEl.textContent}`);

        // TODO: Uncomment this block to connect to the REAL backend
        /*
        try {
            placeOrderBtn.disabled = true;
            placeOrderBtn.textContent = "Placing Order...";

            // First, add all items to the cart on the backend
            for (const item of cart) {
                await fetch(`${API_BASE_URL}/customer/${currentCustomerId}/cart/add`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        foodItemId: item.foodItem.id.toString(),
                        quantity: item.quantity.toString()
                    })
                });
            }

            // Then, place the order
            const response = await fetch(`${API_BASE_URL}/customer/${currentCustomerId}/orders/place`, {
                method: 'POST'
            });
            if (!response.ok) throw new Error('Failed to place order');
            const newOrder = await response.json();

            alert(`Order placed successfully! Your Order ID is ${newOrder.orderId}`);
            
            cart = [];
            renderCart();
            toggleCart(false);

        } catch (error) {
            console.error("Error placing order:", error);
            alert("There was a problem placing your order. Please try again.");
        } finally {
            placeOrderBtn.disabled = false;
            placeOrderBtn.textContent = "Place Order";
        }
        */
        
        // For demo purpose, just clear cart after fake order
        cart = [];
        renderCart();
        toggleCart(false);
    }
    
    async function fetchRestaurants() {
        restaurants = MOCK_RESTAURANTS;
        renderRestaurantList(restaurants);
        
        // TODO: Uncomment this block to connect to the REAL backend
        /*
        try {
            const response = await fetch(`${API_BASE_URL}/admin/restaurants`); // Using admin endpoint to get all restaurants
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            restaurants = data;
            renderRestaurantList(restaurants);
        } catch (error) {
            console.error("Failed to fetch restaurants:", error);
            restaurantListContainer.innerHTML = `<p class="text-red-500 col-span-full text-center p-4 bg-red-100 rounded-lg"><b>Could not load restaurants from the server.</b><br>Please ensure your Java backend is running and CORS is enabled.</p>`;
        }
        */
    }

    // --- INITIALIZATION ---
    function init() {
        renderCategories();
        fetchRestaurants();
        renderCart();
        lucide.createIcons();
    }

    init();
});
