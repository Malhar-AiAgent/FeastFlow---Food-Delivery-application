const MOCK_CATEGORIES = [
    { name: "Pizza", image: "images/category-pizza.jpg" },
    { name: "Biryani", image: "images/category-biryani.jpg" },
    { name: "Thali", image: "images/category-thali.jpg" },
    { name: "Burger", image: "images/category-burger.jpg" },
    { name: "Dosa", image: "images/category-dosa.jpg" },
    { name: "Noodles", image: "images/category-noodles.jpg" }
];

const MOCK_RESTAURANTS = [
    {
        id: 101,
        name: "HariOm Dhaba",
        cuisine: "North Indian, Punjabi",
        rating: 4.5,
        deliveryTime: "30-35 mins",
        priceForTwo: "₹500 for two",
        imageUrl: "images/restaurant-hariom.jpeg",
        menu: [
            { id: 1, name: "Punjabi Thali", price: 340.0, description: "A wholesome platter with paneer makhani, dal, rice, roti, and salad.", restaurant: { id: 101 } },
            { id: 2, name: "Pav Bhaji", price: 140.0, description: "Spicy mashed vegetable curry served with soft buttered bread rolls.", restaurant: { id: 101 } },
            { id: 3, name: "Paneer Butter Masala", price: 280.0, description: "Rich and creamy dish of paneer in a tomato, butter and cashew sauce.", restaurant: { id: 101 } },
            { id: 4, name: "Garlic Naan", price: 60.0, description: "Soft Indian bread topped with garlic and butter.", restaurant: { id: 101 } }
        ]
    },
    {
        id: 102,
        name: "Express Inn",
        cuisine: "Italian, Continental",
        rating: 4.8,
        deliveryTime: "40-45 mins",
        priceForTwo: "₹1200 for two",
        imageUrl: "images/restaurant-expressinn.jpg",
        menu: [
            { id: 5, name: "Margherita Pizza", price: 450.0, description: "Classic pizza with fresh mozzarella, tomatoes, and basil on a thin crust.", restaurant: { id: 102 } },
            { id: 6, name: "Arrabbiata Pasta", price: 380.0, description: "Penne pasta in a spicy tomato sauce with garlic and red chili peppers.", restaurant: { id: 102 } },
            { id: 7, name: "Caesar Salad", price: 320.0, description: "Crisp romaine lettuce with Caesar dressing, croutons, and parmesan.", restaurant: { id: 102 } }
        ]
    },
    {
        id: 103,
        name: "South Delights",
        cuisine: "South Indian",
        rating: 4.6,
        deliveryTime: "20-25 mins",
        priceForTwo: "₹300 for two",
        imageUrl: "images/restaurant-southdelights.jpeg",
        menu: [
            { id: 8, name: "Masala Dosa", price: 120.0, description: "A crispy crepe made from fermented rice and lentils, filled with spiced potatoes.", restaurant: { id: 103 } },
            { id: 9, name: "Idli Sambar", price: 90.0, description: "Steamed rice cakes served with a flavorful lentil-based vegetable stew.", restaurant: { id: 103 } },
            { id: 10, name: "Rava Upma", price: 100.0, description: "A thick porridge made from dry-roasted semolina, cooked with vegetables and spices.", restaurant: { id: 103 } }
        ]
    },
    {
        id: 104,
        name: "Burger Junction",
        cuisine: "Fast Food, American",
        rating: 4.3,
        deliveryTime: "25-30 mins",
        priceForTwo: "₹450 for two",
        imageUrl: "images/restaurant-burgerjunction.jpeg",
        menu: [
            { id: 11, name: "Classic Chicken Burger", price: 220.0, description: "Juicy grilled chicken patty with lettuce, tomato, and our secret sauce.", restaurant: { id: 104 } },
            { id: 12, name: "Veggie Supreme Burger", price: 180.0, description: "A delicious vegetable patty topped with cheese, onions, and pickles.", restaurant: { id: 104 } },
            { id: 13, name: "Peri Peri Fries", price: 130.0, description: "Crispy golden fries tossed in a spicy peri-peri seasoning.", restaurant: { id: 104 } }
        ]
    }
];