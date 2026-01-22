import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderNote, setOrderNote] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Complete Indian menu items array with correct images
  const menuItems = [
    // APPETIZERS & STARTERS
    {
      id: 1,
      name: "Paneer Tikka",
      description: "Cubes of cottage cheese marinated in spices and grilled in clay oven",
      price: 450,
      category: "starters",
      spiceLevel: 2,
      vegetarian: true,
      signature: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "15 mins"
    },
    {
      id: 2,
      name: "Samosa",
      description: "Crispy pastry filled with spiced potatoes and peas",
      price: 50,
      category: "starters",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 3,
      name: "Chicken Tikka",
      description: "Succulent chicken pieces marinated in yogurt and spices, grilled",
      price: 480,
      category: "starters",
      spiceLevel: 2,
      vegetarian: false,
      signature: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.TbkafAde-v3rJ2-MSSCBTwHaEK?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 4,
      name: "Vegetable Pakora",
      description: "Assorted vegetables dipped in spiced gram flour batter and deep fried",
      price: 180,
      category: "starters",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.CMC_igHBCIY0r4YT70z3YQHaHa?pid=Api&P=0&h=180",
      prepTime: "12 mins"
    },
    {
      id: 5,
      name: "Fish Amritsari",
      description: "Boneless fish marinated in gram flour batter and deep fried",
      price: 520,
      category: "starters",
      spiceLevel: 2,
      vegetarian: false,
      premium: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.MxxZIpGshQalkWZI9lXBcAHaHa?pid=Api&P=0&h=180",
      prepTime: "18 mins"
    },
    {
      id: 6,
      name: "Mutton Seekh Kebab",
      description: "Minced mutton kebabs with aromatic spices, grilled on skewers",
      price: 550,
      category: "starters",
      spiceLevel: 3,
      vegetarian: false,
      signature: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.mWz1Gu07d08PzZuwbTQwxQHaHa?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 7,
      name: "Aloo Tikki Chaat",
      description: "Crispy potato patties topped with yogurt, chutneys and spices",
      price: 150,
      category: "starters",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.DPSyzZBMR_XKAbS4gnK2CQHaGH?pid=Api&P=0&h=180",
      prepTime: "10 mins"
    },
    {
      id: 8,
      name: "Masala Dosa",
      description: "Spinach and green pea kebabs with mild spices",
      price: 100,
      category: "starters",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.KsFRaYUKdmOQrcujptKO7wHaE7?pid=Api&P=0&h=180",
      prepTime: "15 mins"
    },

    // MAIN COURSE - VEGETARIAN
    {
      id: 9,
      name: "Paneer Butter Masala",
      description: "Cottage cheese cubes in rich tomato and butter gravy",
      price: 380,
      category: "mains",
      spiceLevel: 2,
      vegetarian: true,
      signature: true,
      popular: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.Cubwl8pmN-IAlDjoZVO91gHaJQ?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 10,
      name: "Palak Paneer",
      description: "Cottage cheese in creamy spinach gravy",
      price: 360,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://thumbs.dreamstime.com/z/palak-paneer-22953081.jpg",
      prepTime: "18 mins"
    },
    {
      id: 11,
      name: "Malai Kofta",
      description: "Vegetable dumplings in rich creamy gravy",
      price: 400,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      signature: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.mHD4kOz5DN9bRhW6AGhvpQHaHa?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 12,
      name: "Chana Masala",
      description: "Chickpeas cooked in spicy onion-tomato gravy",
      price: 280,
      category: "mains",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.Wxc6uIDrMH2nnZ8qsioRrAHaD4?pid=Api&P=0&h=180",
      prepTime: "15 mins"
    },
    {
      id: 13,
      name: "Dal Makhani",
      description: "Black lentils slow cooked with butter and cream",
      price: 320,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      signature: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.bftTJDSpsSdQO66udV1NXAHaE8?pid=Api&P=0&h=180",
      prepTime: "30 mins"
    },
    {
      id: 14,
      name: "Mixed Vegetable Curry",
      description: "Assorted vegetables in mild coconut gravy",
      price: 300,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.H9_9Tll5xet50Q-QvJby-gHaE7?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 15,
      name: "Navratan Korma",
      description: "Nine gems vegetables in rich creamy gravy",
      price: 420,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      premium: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.vQEP2xKtv5fXdH2v4lT5dAHaHa?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 16,
      name: "Bhindi Masala",
      description: "Okra cooked with onions, tomatoes and spices",
      price: 280,
      category: "mains",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.D8EB2qLSR3xq94Snt2QCXgHaHa?pid=Api&P=0&h=180",
      prepTime: "15 mins"
    },

    // MAIN COURSE - NON-VEGETARIAN
    {
      id: 17,
      name: "Butter Chicken",
      description: "Tender chicken in rich tomato and butter gravy",
      price: 480,
      category: "mains",
      spiceLevel: 2,
      vegetarian: false,
      signature: true,
      popular: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.YZCAofxAe8pGPTU-UunQ6gHaFj?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 18,
      name: "Chicken Tikka Masala",
      description: "Grilled chicken pieces in creamy tomato gravy",
      price: 460,
      category: "mains",
      spiceLevel: 2,
      vegetarian: false,
      popular: true,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "22 mins"
    },
    {
      id: 19,
      name: "Lamb Rogan Josh",
      description: "Tender lamb cooked in aromatic Kashmiri gravy",
      price: 550,
      category: "mains",
      spiceLevel: 3,
      vegetarian: false,
      premium: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.p_FHqDREcxw8o6MIp8ZfbQHaEO?pid=Api&P=0&h=180",
      prepTime: "35 mins"
    },
    {
      id: 20,
      name: "Fish Curry",
      description: "Fresh fish cooked in spicy coconut gravy",
      price: 420,
      category: "mains",
      spiceLevel: 2,
      vegetarian: false,
      image: "https://tse3.mm.bing.net/th/id/OIP.AjTxvaxNmYx3u7vp4OYXNwHaHa?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 21,
      name: "Mutton Korma",
      description: "Mutton cooked in rich yogurt and nut gravy",
      price: 520,
      category: "mains",
      spiceLevel: 2,
      vegetarian: false,
      signature: true,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "40 mins"
    },
    {
      id: 22,
      name: "Chicken Chettinad",
      description: "Spicy chicken curry from Chettinad region",
      price: 480,
      category: "mains",
      spiceLevel: 4,
      vegetarian: false,
      image: "https://tse4.mm.bing.net/th/id/OIP.NSUmRRkj4DGYqKrk86_RywHaE7?pid=Api&P=0&h=180",
      prepTime: "30 mins"
    },
    {
      id: 23,
      name: "Kadai Chicken",
      description: "Chicken cooked with bell peppers in kadai style",
      price: 450,
      category: "mains",
      spiceLevel: 3,
      vegetarian: false,
      image: "https://tse4.mm.bing.net/th/id/OIP.oTSFkd0KxIE4aebxWBLPugHaHa?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 24,
      name: "Goan Fish Curry",
      description: "Fish cooked in Goan style coconut curry",
      price: 440,
      category: "mains",
      spiceLevel: 3,
      vegetarian: false,
      premium: true,
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "22 mins"
    },

    // BIRYANI & RICE
    {
      id: 25,
      name: "Chicken Biryani",
      description: "Fragrant basmati rice cooked with chicken and spices",
      price: 380,
      category: "biryani",
      spiceLevel: 3,
      vegetarian: false,
      signature: true,
      popular: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.hYAWojbrro3xW62L1cH6awHaE8?pid=Api&P=0&h=180",
      prepTime: "30 mins"
    },
    {
      id: 26,
      name: "Vegetable Biryani",
      description: "Aromatic rice cooked with assorted vegetables",
      price: 320,
      category: "biryani",
      spiceLevel: 2,
      vegetarian: true,
      popular: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.moau_4NFhf_ysBXo4IIeFQHaJQ?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 27,
      name: "Mutton Biryani",
      description: "Traditional dum-cooked biryani with tender mutton",
      price: 450,
      category: "biryani",
      spiceLevel: 3,
      vegetarian: false,
      signature: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.QEOrOD6Sl-uFBkpcyoA0GAHaEJ?pid=Api&P=0&h=180",
      prepTime: "45 mins"
    },
    {
      id: 28,
      name: "Paneer Biryani",
      description: "Fragrant rice with cottage cheese and spices",
      price: 350,
      category: "biryani",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.VyDcC7jforWn0h1ErpldaAHaEJ?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 29,
      name: "Hyderabadi Biryani",
      description: "Royal biryani cooked with marinated meat and saffron",
      price: 420,
      category: "biryani",
      spiceLevel: 3,
      vegetarian: false,
      premium: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.cZGrZDTMkFZF8TV-APIVZQHaE8?pid=Api&P=0&h=180",
      prepTime: "50 mins"
    },
    {
      id: 30,
      name: "Jeera Rice",
      description: "Basmati rice tempered with cumin seeds",
      price: 180,
      category: "rice",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.KslSK6FLpkN83WF9VBXyogHaFj?pid=Api&P=0&h=180 ",
      prepTime: "15 mins"
    },
    {
      id: 31,
      name: "Vegetable Pulao",
      description: "Fragrant rice cooked with mixed vegetables",
      price: 220,
      category: "rice",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.hu_JfuSAsvVw11yRW85EqQHaGh?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 32,
      name: "Kashmiri Pulao",
      description: "Sweet and savory rice with dry fruits",
      price: 280,
      category: "rice",
      spiceLevel: 0,
      vegetarian: true,
      premium: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.76HSTIIjezpEicsY_KZGuAHaD4?pid=Api&P=0&h=180",
      prepTime: "25 mins"
    },
    {
      id: 33,
      name: "Lemon Rice",
      description: "South Indian style tangy rice",
      price: 90,
      category: "rice",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP._sYVamdjlUcbo5ugRIXtdgHaGQ?pid=Api&P=0&h=180",
      prepTime: "12 mins"
    },

    // TANDOOR & BREADS
    {
      id: 34,
      name: "Tandoori Chicken",
      description: "Whole chicken marinated in spices and clay oven roasted",
      price: 550,
      category: "tandoor",
      spiceLevel: 2,
      vegetarian: false,
      signature: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.4zjkj9AOvGgB7iwJ7UnoBAHaFj?pid=Api&P=0&h=180",
      prepTime: "30 mins"
    },
    {
      id: 35,
      name: "Tandoori Roti",
      description: "Whole wheat bread baked in clay oven",
      price: 40,
      category: "breads",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://tse4.mm.bing.net/th/id/OIP.bPSWHoUMyYqJ5EqH1bxw4gHaLH?pid=Api&P=0&h=180",
      prepTime: "5 mins"
    },
    {
      id: 36,
      name: "Garlic Naan",
      description: "Leavened bread with garlic and butter",
      price: 70,
      category: "breads",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.O82i3I5tsA-JHP9_PR1sFQHaI9?pid=Api&P=0&h=180",
      prepTime: "8 mins"
    },
    {
      id: 37,
      name: "Butter Naan",
      description: "Soft leavened bread with butter",
      price: 60,
      category: "breads",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://i.pinimg.com/originals/b4/7d/4a/b47d4a3b0334a2b52a3e9c391a327327.jpg",
      prepTime: "5 mins"
    },
    {
      id: 38,
      name: "Laccha Paratha",
      description: "Layered whole wheat flatbread",
      price: 80,
      category: "breads",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.6tu7Mz_K1e1S0kN3brUm8gHaE8?pid=Api&P=0&h=180",
      prepTime: "10 mins"
    },
    {
      id: 39,
      name: "Rumali Roti",
      description: "Thin handkerchief bread",
      price: 50,
      category: "breads",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.fP66nP_LnKt0BKl-hjM3IAHaE7?pid=Api&P=0&h=180",
      prepTime: "7 mins"
    },
    {
      id: 40,
      name: "Missi Roti",
      description: "Spiced gram flour flatbread",
      price: 65,
      category: "breads",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.uSaSOhEJktImjn3-w51CAgHaJ4?pid=Api&P=0&h=180",
      prepTime: "10 mins"
    },
    {
      id: 41,
      name: "Tandoori Paneer",
      description: "Cottage cheese cubes marinated and grilled",
      price: 420,
      category: "tandoor",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.NxqaifGcxDRfbHXarHjVkAHaE7?pid=Api&P=0&h=180",
      prepTime: "15 mins"
    },

    // STREET FOOD
    {
      id: 42,
      name: "Pani Puri",
      description: "Crispy puris filled with spicy tangy water",
      price: 120,
      category: "streetfood",
      spiceLevel: 3,
      vegetarian: true,
      signature: true,
      popular: true,
      image: "https://tse2.mm.bing.net/th/id/OIP.0eQVI0jMAuFSR2XEXIAFJgHaHa?pid=Api&P=0&h=180",
      prepTime: "8 mins"
    },
    {
      id: 43,
      name: "Bhel Puri",
      description: "Puffed rice with veggies and tangy tamarind sauce",
      price: 110,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      popular: true,
      image: "https://tse3.mm.bing.net/th/id/OIP.-kocKBtNbIKC43_7DYJIhAHaE8?pid=Api&P=0&h=180",
      prepTime: "6 mins"
    },
    {
      id: 44,
      name: "Pav Bhaji",
      description: "Spiced vegetable mash served with buttered buns",
      price: 180,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      signature: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.F1HTDuq2A45CZbbBC-h9vwHaHa?pid=Api&P=0&h=180",
      prepTime: "15 mins"
    },
    {
      id: 45,
      name: "Vada Pav",
      description: "Spicy potato fritter in a bun with chutneys",
      price: 90,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.iUU8bgMBD95yK802-7_NQQHaF7?pid=Api&P=0&h=180",
      prepTime: "10 mins"
    },
    {
      id: 46,
      name: "Puri",
      description: "Spicy chickpeas with deep fried bread",
      price: 220,
      category: "streetfood",
      spiceLevel: 3,
      vegetarian: true,
      signature: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.fPrIMMqOYHRshWdKR1IhuwHaEK?pid=Api&P=0&h=180",
      prepTime: "20 mins"
    },
    {
      id: 47,
      name: "Dahi Puri",
      description: "Crisp puris filled with yogurt and chutneys",
      price: 140,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://www.southindianfoods.in/recipe_picture_enlarge/dahi-puri-recipe.jpg",
      prepTime: "8 mins"
    },
    {
      id: 48,
      name: "Aloo Chaat",
      description: "Spiced potato chunks with chutneys and sev",
      price: 130,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://tse1.mm.bing.net/th/id/OIP.wIb4u5zQNFjTrRJr-XNwwwHaE7?pid=Api&P=0&h=180",
      prepTime: "10 mins"
    },
    {
      id: 49,
      name: "Kachori",
      description: "Crispy fried pastry filled with spiced lentils",
      price: 120,
      category: "streetfood",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "12 mins"
    },

    // THALIS
    {
      id: 50,
      name: "Vegetarian Thali",
      description: "Complete meal with 4 curries, rice, bread, dessert",
      price: 750,
      category: "thalis",
      spiceLevel: 2,
      vegetarian: true,
      premium: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "20 mins"
    },
    {
      id: 51,
      name: "Non-Veg Thali",
      description: "Complete meal with chicken curry, fish, rice, bread, dessert",
      price: 950,
      category: "thalis",
      spiceLevel: 3,
      vegetarian: false,
      premium: true,
      signature: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "25 mins"
    },
    {
      id: 52,
      name: "Maharaja Thali",
      description: "Royal platter with 6 curries, biryani, multiple breads, desserts",
      price: 1250,
      category: "thalis",
      spiceLevel: 2,
      vegetarian: false,
      premium: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "30 mins"
    },
    {
      id: 53,
      name: "Mini Thali",
      description: "Light meal with 2 curries, rice, bread, dessert",
      price: 550,
      category: "thalis",
      spiceLevel: 2,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "15 mins"
    },
    {
      id: 54,
      name: "South Indian Thali",
      description: "Traditional South Indian meal with rice, sambar, rasam, vegetables",
      price: 650,
      category: "thalis",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "18 mins"
    },

    // DESSERTS
    {
      id: 55,
      name: "Gulab Jamun",
      description: "Deep fried milk solids in sugar syrup",
      price: 180,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      signature: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },
    {
      id: 56,
      name: "Rasmalai",
      description: "Soft cheese patties in sweetened, thickened milk",
      price: 200,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1567171929363-66d65871d2aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "7 mins"
    },
    {
      id: 57,
      name: "Kheer",
      description: "Traditional rice pudding with nuts and cardamom",
      price: 160,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "15 mins"
    },
    {
      id: 58,
      name: "Gajar Ka Halwa",
      description: "Carrot pudding cooked in milk with dry fruits",
      price: 190,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1606479842285-859bf7f8f6e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "25 mins"
    },
    {
      id: 59,
      name: "Kulfi",
      description: "Traditional Indian ice cream with pistachios",
      price: 140,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "3 mins"
    },
    {
      id: 60,
      name: "Jalebi",
      description: "Crispy spiral sweets soaked in sugar syrup",
      price: 130,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 61,
      name: "Rasgulla",
      description: "Soft spongy cheese balls in light sugar syrup",
      price: 170,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },
    {
      id: 62,
      name: "Shahi Tukda",
      description: "Bread pudding with reduced milk and dry fruits",
      price: 210,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      premium: true,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "12 mins"
    },
    {
      id: 63,
      name: "Besan Ladoo",
      description: "Sweet gram flour balls with ghee and nuts",
      price: 150,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 64,
      name: "Mango Shrikhand",
      description: "Sweetened strained yogurt with mango pulp",
      price: 180,
      category: "desserts",
      spiceLevel: 0,
      vegetarian: true,
      premium: true,
      image: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "8 mins"
    },

    // BEVERAGES
    {
      id: 65,
      name: "Mango Lassi",
      description: "Refreshing yogurt drink with mango pulp",
      price: 150,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "3 mins"
    },
    {
      id: 66,
      name: "Masala Chai",
      description: "Traditional Indian spiced tea",
      price: 80,
      category: "beverages",
      spiceLevel: 1,
      vegetarian: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },
    {
      id: 67,
      name: "Sweet Lassi",
      description: "Sweetened yogurt drink with rose water",
      price: 120,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1536599018109-73a90c81a1ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "3 mins"
    },
    {
      id: 68,
      name: "Nimbu Pani",
      description: "Fresh lemonade with mint and spices",
      price: 90,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "4 mins"
    },
    {
      id: 69,
      name: "Badam Milk",
      description: "Almond flavored warm milk with saffron",
      price: 160,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      premium: true,
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "8 mins"
    },
    {
      id: 70,
      name: "Shikanji",
      description: "Indian style lemon soda with spices",
      price: 100,
      category: "beverages",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1559820620-386655f4d6e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "4 mins"
    },
    {
      id: 71,
      name: "Rose Lassi",
      description: "Yogurt drink flavored with rose syrup",
      price: 140,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "3 mins"
    },
    {
      id: 72,
      name: "Filter Coffee",
      description: "South Indian style strong filter coffee",
      price: 120,
      category: "beverages",
      spiceLevel: 0,
      vegetarian: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },
    {
      id: 73,
      name: "Thandai",
      description: "Traditional Indian cooling drink with nuts and spices",
      price: 180,
      category: "beverages",
      spiceLevel: 1,
      vegetarian: true,
      premium: true,
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 74,
      name: "Jal Jeera",
      description: "Refreshing cumin flavored drink with mint",
      price: 110,
      category: "beverages",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },

    // SOUPS & SALADS
    {
      id: 75,
      name: "Tomato Shorba",
      description: "Spiced tomato soup with Indian herbs",
      price: 160,
      category: "starters",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 76,
      name: "Chicken Soup",
      description: "Clear chicken soup with vegetables and herbs",
      price: 200,
      category: "starters",
      spiceLevel: 1,
      vegetarian: false,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "12 mins"
    },
    {
      id: 77,
      name: "Kachumber Salad",
      description: "Fresh cucumber, tomato and onion salad",
      price: 120,
      category: "starters",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "5 mins"
    },
    {
      id: 78,
      name: "Sprouts Salad",
      description: "Healthy sprouted lentils with lemon dressing",
      price: 140,
      category: "starters",
      spiceLevel: 0,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "8 mins"
    },

    // SOUTH INDIAN SPECIALS
    {
      id: 79,
      name: "Masala Dosa",
      description: "Crispy rice crepe filled with spiced potatoes",
      price: 220,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      signature: true,
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "15 mins"
    },
    {
      id: 80,
      name: "Idli Sambar",
      description: "Steamed rice cakes with lentil soup",
      price: 180,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      popular: true,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "10 mins"
    },
    {
      id: 81,
      name: "Uttapam",
      description: "Thick pancake with vegetables",
      price: 200,
      category: "mains",
      spiceLevel: 1,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "12 mins"
    },
    {
      id: 82,
      name: "Vada Sambar",
      description: "Lentil doughnuts with vegetable stew",
      price: 190,
      category: "mains",
      spiceLevel: 2,
      vegetarian: true,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      prepTime: "15 mins"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Dishes', icon: '🍽️' },
    { id: 'starters', name: 'Starters', icon: '🥘' },
    { id: 'mains', name: 'Main Course', icon: '🍛' },
    { id: 'biryani', name: 'Biryani & Rice', icon: '🍚' },
    { id: 'tandoor', name: 'Tandoor', icon: '🔥' },
    { id: 'breads', name: 'Breads', icon: '🥖' },
    { id: 'streetfood', name: 'Street Food', icon: '🌭' },
    { id: 'thalis', name: 'Thalis', icon: '🥙' },
    { id: 'desserts', name: 'Desserts', icon: '🍮' },
    { id: 'beverages', name: 'Drinks', icon: '🥤' }
  ];

  const getSpiceLevelIcons = (level) => {
    return '🌶️'.repeat(level);
  };

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item) => {
    setSelectedItem(item);
    setQuantity(1);
  };

  const confirmAddToCart = () => {
    if (selectedItem) {
      const existingItem = cart.find(cartItem => cartItem.id === selectedItem.id);
      
      if (existingItem) {
        setCart(cart.map(cartItem =>
          cartItem.id === selectedItem.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        ));
      } else {
        setCart([...cart, {
          ...selectedItem,
          quantity: quantity,
          note: ''
        }]);
      }
      
      setSelectedItem(null);
      setQuantity(1);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

 const placeOrder = async () => {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

if (!loggedUser || !loggedUser.email) {
  alert("Please login to place an order");
  return;
}

console.log("🟢 Order placed by:", loggedUser.email);
  if (cart.length === 0) return;

  console.log("🟡 placeOrder called");
  console.log("🟡 Cart items:", cart);

  const orderDetails = cart.map(item =>
    `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
  ).join('\n');

  const message = `
New Order Received 🍽️

${orderDetails}

Total Items: ${getCartCount()}
Total Amount: ₹${getCartTotal()}
Note: ${orderNote || "None"}
`;

  try {
    console.log("🟢 Sending mail request to backend...");

    const res = await fetch("http://localhost:5000/send-mail", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: loggedUser.email,   // ✅ SEND TO LOGGED-IN USER
    subject: "🛎️ Order Confirmation - Saffron Palace",
    message
  })
});

    console.log("🟢 HTTP status:", res.status);
    console.log("🟢 HTTP ok:", res.ok);

    const data = await res.json();
    console.log("🟢 Backend response JSON:", data);

    if (!res.ok) {
      console.error("🔴 Backend returned error response");
    }

    console.log("✅ Mail API finished without network error");

    alert(data.msg || "Order placed & mail sent!");

    // Clear cart
    setCart([]);
    setOrderNote('');
    setShowCart(false);

  } catch (error) {
    console.error("🔥 FETCH FAILED (frontend catch block)");
    console.error("🔥 Error object:", error);

    alert("Order placed but mail failed ❌");

    // NOTE: order is already placed
    setCart([]);
    setOrderNote('');
    setShowCart(false);
  }
};



  const clearCart = () => {
    setCart([]);
    setOrderNote('');
  };

  return (
    <div className="menu-page">
      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${showCart ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Your Order</h3>
          <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
        </div>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <button className="browse-btn" onClick={() => setShowCart(false)}>
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">₹{item.price} × {item.quantity}</p>
                  </div>
                  <div className="cart-item-controls">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="cart-total">
                <span>Subtotal:</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="cart-total grand-total">
                <span>Total:</span>
                <span>₹{getCartTotal()}</span>
              </div>
              
              <div className="order-notes">
                <label>Special Instructions:</label>
                <textarea
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Any allergies, extra spice, etc."
                  rows="3"
                />
              </div>
              
              <div className="cart-actions">
                <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
                <button className="order-now-btn" onClick={placeOrder}>
                  Order Now - ₹{getCartTotal()}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Cart Overlay */}
      {showCart && <div className="cart-overlay" onClick={() => setShowCart(false)}></div>}

      {/* Cart Floating Button */}
      <div className="cart-floating-btn" onClick={() => setShowCart(true)}>
        <span className="cart-icon">🛒</span>
        {getCartCount() > 0 && (
          <span className="cart-count">{getCartCount()}</span>
        )}
        <span className="cart-text">View Cart</span>
      </div>

      {/* Item Modal */}
      {selectedItem && (
        <div className="item-modal">
          <div className="modal-content">
            <button className="close-modal" onClick={() => setSelectedItem(null)}>×</button>
            
            <div className="modal-image">
              <img src={selectedItem.image} alt={selectedItem.name} />
            </div>
            
            <div className="modal-details">
              <h2>{selectedItem.name}</h2>
              <p className="modal-price">₹{selectedItem.price}</p>
              <p className="modal-description">{selectedItem.description}</p>
              
              <div className="modal-tags">
                {selectedItem.vegetarian && <span className="tag veg">🥬 Vegetarian</span>}
                {selectedItem.signature && <span className="tag signature">⭐ Signature Dish</span>}
                {selectedItem.premium && <span className="tag premium">✨ Premium</span>}
                <span className="tag spice">Spice: {getSpiceLevelIcons(selectedItem.spiceLevel)}</span>
              </div>
              
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setSelectedItem(null)}>
                  Cancel
                </button>
                <button className="add-to-cart-btn" onClick={confirmAddToCart}>
                  Add {quantity} to Cart - ₹{selectedItem.price * quantity}
                </button>
              </div>
            </div>
          </div>
          <div className="modal-overlay" onClick={() => setSelectedItem(null)}></div>
        </div>
      )}

      {/* Hero Section */}
      <section className="menu-hero">
        <div className="container">
          <h1 className="hero-title">Saffron Palace Menu</h1>
          <p className="hero-subtitle">
            Experience authentic Indian flavors • Premium spices • Fresh ingredients daily
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{menuItems.length}+</span>
              <span className="stat-label">Dishes</span>
            </div>
            <div className="stat">
              <span className="stat-number">45</span>
              <span className="stat-label">Minutes</span>
            </div>
            <div className="stat">
              <span className="stat-number">⭐ 4.8</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Category Navigation */}
        <div className="category-nav">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="menu-card">
              <div className="card-badges">
                {item.signature && <span className="badge signature">Signature</span>}
                {item.popular && <span className="badge popular">🔥 Popular</span>}
                {item.vegetarian && <span className="badge vegetarian">🥬 Veg</span>}
                <span className="badge category">{item.category}</span>
              </div>
              
              <div className="card-image">
                <img src={item.image} alt={item.name} />
                <div className="card-overlay">
                  <button className="quick-view-btn" onClick={() => addToCart(item)}>
                    Quick View
                  </button>
                </div>
              </div>
              
              <div className="card-content">
                <div className="card-header">
                  <h3 className="item-name">{item.name}</h3>
                  <span className="item-price">₹{item.price}</span>
                </div>
                
                <p className="item-description">{item.description}</p>
                
                <div className="card-details">
                  <div className="spice-level">
                    <span>Spice: {getSpiceLevelIcons(item.spiceLevel)}</span>
                  </div>
                  {item.prepTime && (
                    <div className="prep-time">
                      <span>⏰ {item.prepTime}</span>
                    </div>
                  )}
                </div>
                
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  <span>Add to Cart</span>
                  <span>+</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary Bar */}
        {cart.length > 0 && (
          <div className="cart-summary-bar">
            <div className="cart-summary-content">
              <div className="cart-info">
                <span className="cart-count">{getCartCount()} items</span>
                <span className="cart-total">Total: ₹{getCartTotal()}</span>
              </div>
              <div className="cart-actions-bar">
                <button className="view-cart-btn" onClick={() => setShowCart(true)}>
                  View Cart
                </button>
                <button className="checkout-btn" onClick={placeOrder}>
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;