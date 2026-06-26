import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'Agglo 70:30',
    price: 2.50, // Base price for 25g
    sizes: ['25g', '50g', '100g'],
    sizePrices: { '25g': 2.50, '50g': 4.50, '100g': 8.00 },
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=600&auto=format&fit=crop',
    roastLevel: 'Medium-Dark',
    origin: 'Chhapi, Gujarat, India',
    flavorNotes: ['Roasted Beans', 'Dark Chocolate', 'Nutty Finish'],
    description: 'A strong and flavorful blend crafted for coffee lovers who enjoy a bold, traditional taste with the perfect balance of 70% coffee and 30% chicory.',
    brewingGuide: 'Best brewed using a traditional Indian filter, Drip coffee maker, or French Press. Steep with hot milk for an authentic, energizing milk coffee experience.',
    blendRatio: '70% Coffee, 30% Chicory',
    aroma: 'Strong and inviting',
    taste: 'Bold and intense',
    body: 'Full-bodied texture',
    bestFor: 'Morning energy boost',
    servingStyle: 'Hot coffee with milk',
    reviews: [
      { name: 'Kushal Patel', rating: 5, comment: 'Authentic taste! The 70:30 ratio is absolutely perfect for my morning cup.' }
    ],
    availability: 'In Stock',
    category: 'Signature',
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'Cafe Special',
    price: 3.50, // Base price for 25g
    sizes: ['25g', '50g', '100g'],
    sizePrices: { '25g': 3.50, '50g': 6.00, '100g': 10.50 },
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600&auto=format&fit=crop',
    roastLevel: 'Premium',
    origin: 'Chhapi, Gujarat, India',
    flavorNotes: ['Smooth Roast', 'Caramel Touch', 'Mild Earthy Notes'],
    description: 'A premium smooth blend delivering a rich aroma and balanced flavor for an exceptional coffee experience every day. 100% pure coffee experience.',
    brewingGuide: 'Excellent for black coffee, pour-over, or cold brew. Steep in cold water for 16 hours to enjoy a smooth, refreshing cold cup.',
    blendRatio: '100% Pure Coffee',
    aroma: 'Rich and smooth',
    taste: 'Well-balanced',
    body: 'Medium-bodied',
    bestFor: 'Daily enjoyment',
    servingStyle: 'Hot or Cold',
    reviews: [
      { name: 'Jiya Joshi', rating: 5, comment: 'So smooth and rich. The caramel hint makes it stand out from typical brands.' }
    ],
    availability: 'In Stock',
    category: 'Signature',
    isBestSeller: true
  }
];

export const AppProvider = ({ children }) => {
  const [products] = useState(MOCK_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState({
    name: 'Aiden Vance',
    email: 'aiden.vance@cosmic.com',
    phone: '9265145372',
    addresses: [
      { id: 1, type: 'Billing & Shipping', street: 'Boutique Kofyca, Post Chhapi', city: 'Chhapi', state: 'Gujarat', zip: '385210' }
    ]
  });
  const [orders, setOrders] = useState([
    {
      id: 'ORD-89312',
      date: '2026-06-15',
      items: [
        { product: MOCK_PRODUCTS[0], quantity: 2, size: '100g' },
        { product: MOCK_PRODUCTS[1], quantity: 1, size: '50g' }
      ],
      subtotal: 22.00,
      shipping: 5.00,
      total: 27.00,
      status: 'In Transit',
      trackingStep: 2, // 0: Placed, 1: Roasted, 2: Shipped, 3: Out for Delivery, 4: Delivered
      address: 'Boutique Kofyca, Post Chhapi, Chhapi, Gujarat, India, 385210',
      paymentMethod: 'Credit Card (ending in 4242)'
    }
  ]);
  const [subscription, setSubscription] = useState(null);

  // Cart operations
  const addToCart = (product, quantity = 1, size = '25g') => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity, size }];
    });
  };

  const removeFromCart = (productId, size) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.product.id === productId && item.size === size)));
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  // Wishlist operations
  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  // User details & Addresses
  const updateUser = (updatedDetails) => {
    setUser((prevUser) => ({ ...prevUser, ...updatedDetails }));
  };

  const addAddress = (address) => {
    setUser((prevUser) => ({
      ...prevUser,
      addresses: [...prevUser.addresses, { ...address, id: Date.now() }]
    }));
  };

  const removeAddress = (addressId) => {
    setUser((prevUser) => ({
      ...prevUser,
      addresses: prevUser.addresses.filter((addr) => addr.id !== addressId)
    }));
  };

  // Orders
  const addOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal: orderData.subtotal,
      shipping: orderData.shipping,
      total: orderData.total,
      status: 'Placed',
      trackingStep: 0,
      address: `${orderData.address.street}, ${orderData.address.city}, ${orderData.address.state}, ${orderData.address.zip}`,
      paymentMethod: orderData.paymentMethod
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  // Subscriptions
  const addSubscription = (plan) => {
    setSubscription({
      plan,
      signupDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      nextDelivery: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  };

  const cancelSubscription = () => {
    setSubscription(null);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        wishlist,
        user,
        orders,
        subscription,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        updateUser,
        addAddress,
        removeAddress,
        addOrder,
        addSubscription,
        cancelSubscription
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
