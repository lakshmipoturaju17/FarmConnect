// App.js - Complete Farmers Digital Marketing Frontend
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// ==================== CONTEXTS ====================
const AuthContext = createContext();
const CartContext = createContext();
const LanguageContext = createContext();

// ==================== CUSTOM HOOKS ====================
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

// ==================== LANGUAGE SETUP ====================
const translations = {
  en: {
    welcome: "Welcome to FarmConnect",
    tagline: "Fresh produce directly from farmers to your table",
    login: "Login",
    register: "Register",
    logout: "Logout",
    farmerDashboard: "Farmer Dashboard",
    uploadProduct: "Upload Product",
    myProducts: "My Products",
    browseProducts: "Browse Products",
    cart: "Cart",
    checkout: "Checkout",
    profile: "Profile",
    searchPlaceholder: "Search products...",
    categories: "Categories",
    all: "All",
    vegetables: "Vegetables",
    fruits: "Fruits",
    grains: "Grains",
    dairy: "Dairy",
    organic: "Organic",
    price: "Price",
    quantity: "Quantity",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    total: "Total",
    remove: "Remove",
    emptyCart: "Your cart is empty",
    productName: "Product Name",
    description: "Description",
    category: "Category",
    unit: "Unit",
    kg: "kg",
    lb: "lb",
    piece: "piece",
    uploadImages: "Upload Images",
    recordVoice: "Record Voice Description",
    startRecording: "Start Recording",
    stopRecording: "Stop Recording",
    submit: "Submit",
    clear: "Clear",
    orders: "Orders",
    revenue: "Revenue",
    customers: "Customers",
    realTimeNotifications: "Real-time Notifications",
    newOrder: "New Order Received!",
    lowStock: "Low Stock Alert",
    paymentSuccess: "Payment Successful!",
    filter: "Filter",
    sort: "Sort",
    priceLowHigh: "Price: Low to High",
    priceHighLow: "Price: High to Low",
    nameAZ: "Name: A to Z",
    newest: "Newest First",
    rating: "Rating"
  },
  hi: {
    welcome: "फार्मकनेक्ट में आपका स्वागत है",
    tagline: "ताजा उपज सीधे किसानों से आपके टेबल तक",
    login: "लॉगिन",
    register: "रजिस्टर",
    logout: "लॉगआउट",
    farmerDashboard: "किसान डैशबोर्ड",
    uploadProduct: "उत्पाद अपलोड करें",
    myProducts: "मेरे उत्पाद",
    browseProducts: "उत्पाद देखें",
    cart: "कार्ट",
    checkout: "चेकआउट",
    profile: "प्रोफाइल",
    searchPlaceholder: "उत्पाद खोजें...",
    categories: "श्रेणियां",
    all: "सभी",
    vegetables: "सब्जियां",
    fruits: "फल",
    grains: "अनाज",
    dairy: "डेयरी",
    organic: "ऑर्गेनिक",
    price: "कीमत",
    quantity: "मात्रा",
    addToCart: "कार्ट में जोड़ें",
    buyNow: "अभी खरीदें",
    total: "कुल",
    remove: "हटाएं",
    emptyCart: "आपकी कार्ट खाली है",
    productName: "उत्पाद का नाम",
    description: "विवरण",
    category: "श्रेणी",
    unit: "इकाई",
    kg: "किलो",
    lb: "पाउंड",
    piece: "टुकड़ा",
    uploadImages: "छवियां अपलोड करें",
    recordVoice: "आवाज विवरण रिकॉर्ड करें",
    startRecording: "रिकॉर्डिंग शुरू करें",
    stopRecording: "रिकॉर्डिंग रोकें",
    submit: "जमा करें",
    clear: "साफ करें",
    orders: "आर्डर",
    revenue: "आय",
    customers: "ग्राहक",
    realTimeNotifications: "रीयल-टाइम सूचनाएं",
    newOrder: "नया आर्डर प्राप्त!",
    lowStock: "कम स्टॉक चेतावनी",
    paymentSuccess: "भुगतान सफल!",
    filter: "फिल्टर",
    sort: "क्रमबद्ध करें",
    priceLowHigh: "कीमत: कम से ज्यादा",
    priceHighLow: "कीमत: ज्यादा से कम",
    nameAZ: "नाम: A से Z",
    newest: "नए पहले",
    rating: "रेटिंग"
  },
  es: {
    welcome: "Bienvenido a FarmConnect",
    tagline: "Productos frescos directamente de agricultores a tu mesa",
    login: "Iniciar Sesión",
    register: "Registrarse",
    logout: "Cerrar Sesión",
    farmerDashboard: "Panel del Agricultor",
    uploadProduct: "Subir Producto",
    myProducts: "Mis Productos",
    browseProducts: "Explorar Productos",
    cart: "Carrito",
    checkout: "Pagar",
    profile: "Perfil",
    searchPlaceholder: "Buscar productos...",
    categories: "Categorías",
    all: "Todos",
    vegetables: "Verduras",
    fruits: "Frutas",
    grains: "Granos",
    dairy: "Lácteos",
    organic: "Orgánico",
    price: "Precio",
    quantity: "Cantidad",
    addToCart: "Añadir al Carrito",
    buyNow: "Comprar Ahora",
    total: "Total",
    remove: "Eliminar",
    emptyCart: "Tu carrito está vacío",
    productName: "Nombre del Producto",
    description: "Descripción",
    category: "Categoría",
    unit: "Unidad",
    kg: "kg",
    lb: "lb",
    piece: "pieza",
    uploadImages: "Subir Imágenes",
    recordVoice: "Grabar Descripción de Voz",
    startRecording: "Comenzar Grabación",
    stopRecording: "Detener Grabación",
    submit: "Enviar",
    clear: "Limpiar",
    orders: "Pedidos",
    revenue: "Ingresos",
    customers: "Clientes",
    realTimeNotifications: "Notificaciones en Tiempo Real",
    newOrder: "¡Nuevo Pedido Recibido!",
    lowStock: "Alerta de Stock Bajo",
    paymentSuccess: "¡Pago Exitoso!",
    filter: "Filtrar",
    sort: "Ordenar",
    priceLowHigh: "Precio: Bajo a Alto",
    priceHighLow: "Precio: Alto a Bajo",
    nameAZ: "Nombre: A a Z",
    newest: "Más Nuevo Primero",
    rating: "Calificación"
  }
};

// ==================== COMPONENTS ====================

// Language Selector Component
const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  
  return (
    <select 
      value={language} 
      onChange={(e) => setLanguage(e.target.value)}
      className="px-3 py-2 border rounded-lg bg-white text-gray-700"
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      <option value="es">Español</option>
    </select>
  );
};

// Header Component
const Header = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <span className="text-3xl">🌾</span>
            <span className="text-xl font-bold text-green-600">FarmConnect</span>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-green-600 transition">
              {t('browseProducts')}
            </Link>
            
            {user ? (
              <>
                {user.role === 'farmer' && (
                  <Link to="/farmer/dashboard" className="text-gray-700 hover:text-green-600 transition">
                    {t('farmerDashboard')}
                  </Link>
                )}
                <Link to="/cart" className="relative text-gray-700 hover:text-green-600 transition">
                  {t('cart')}
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                      {cartItems.length}
                    </span>
                  )}
                </Link>
                <Link to="/profile" className="text-gray-700 hover:text-green-600 transition">
                  {t('profile')}
                </Link>
                <button 
                  onClick={logout}
                  className="text-gray-700 hover:text-green-600 transition"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-green-600 transition">
                  {t('login')}
                </Link>
                <Link 
                  to="/register" 
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  {t('register')}
                </Link>
              </>
            )}
            
            <LanguageSelector />
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

// Search and Filter Component
const SearchFilter = ({ onSearch, onFilter, onSort }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    organic: false,
    priceRange: [0, 1000]
  });
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['all', 'vegetables', 'fruits', 'grains', 'dairy'];

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    onSort(value);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('searchPlaceholder')}
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder={t('searchPlaceholder')}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('categories')}
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {t(cat)}
              </option>
            ))}
          </select>
        </div>

        {/* Organic Filter */}
        <div className="flex items-center">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.organic}
              onChange={(e) => handleFilterChange('organic', e.target.checked)}
              className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
            />
            <span className="text-sm text-gray-700">{t('organic')}</span>
          </label>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('sort')}
          </label>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg"
          >
            <option value="newest">{t('newest')}</option>
            <option value="priceLowHigh">{t('priceLowHigh')}</option>
            <option value="priceHighLow">{t('priceHighLow')}</option>
            <option value="nameAZ">{t('nameAZ')}</option>
            <option value="rating">{t('rating')}</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// Product Card Component
const ProductCard = ({ product, onAddToCart }) => {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVoicePlay = () => {
    if (product.voiceOver) {
      setIsPlaying(true);
      // Simulate voice playback
      setTimeout(() => setIsPlaying(false), 3000);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {product.organic && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
            {t('organic')}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-green-600">${product.price}</span>
          <span className="text-sm text-gray-500">
            {product.quantity} {t(product.unit)}
          </span>
        </div>

        {/* Voice Description */}
        {product.voiceOver && (
          <div className="mb-3">
            <button
              onClick={handleVoicePlay}
              disabled={isPlaying}
              className={`w-full py-2 rounded-lg text-sm ${
                isPlaying 
                  ? 'bg-gray-400 text-white' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {isPlaying ? 'Playing...' : '🎤 Play Voice Description'}
            </button>
          </div>
        )}

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
        >
          {t('addToCart')}
        </button>
      </div>
    </motion.div>
  );
};

// Voice Recorder Component
const VoiceRecorder = ({ onRecordingComplete }) => {
  const { t } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState('');
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioURL(audioUrl);
        onRecordingComplete(audioBlob);
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Microphone access is required for voice recording.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
      <div className="text-4xl mb-2">🎤</div>
      <p className="text-gray-600 mb-4">{t('recordVoice')}</p>
      
      <div className="flex justify-center space-x-4">
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`px-6 py-3 rounded-lg font-semibold ${
            isRecording 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {isRecording ? t('stopRecording') : t('startRecording')}
        </button>
      </div>

      {audioURL && (
        <div className="mt-4">
          <audio controls src={audioURL} className="w-full" />
        </div>
      )}
    </div>
  );
};

// Real-time Notification System
const NotificationSystem = () => {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Simulate real-time notifications
    const intervals = [
      setTimeout(() => {
        setNotifications(prev => [...prev, {
          id: 1,
          type: 'order',
          message: t('newOrder'),
          time: new Date(),
          read: false
        }]);
      }, 5000),
      
      setTimeout(() => {
        setNotifications(prev => [...prev, {
          id: 2,
          type: 'stock',
          message: t('lowStock'),
          time: new Date(),
          read: false
        }]);
      }, 10000),
      
      setTimeout(() => {
        setNotifications(prev => [...prev, {
          id: 3,
          type: 'payment',
          message: t('paymentSuccess'),
          time: new Date(),
          read: false
        }]);
      }, 15000)
    ];

    return () => intervals.forEach(clearTimeout);
  }, [t]);

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="fixed top-20 right-4 z-50">
      {/* Notification Bell */}
      <div className="relative">
        <button className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition">
          🔔
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
        
        {/* Notifications Dropdown */}
        {notifications.length > 0 && (
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl">
            {notifications.slice(-3).map(notification => (
              <div
                key={notification.id}
                className={`p-4 border-b ${
                  notification.read ? 'bg-gray-50' : 'bg-yellow-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium">{notification.message}</p>
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {notification.time.toLocaleTimeString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Payment Integration Component
const PaymentIntegration = ({ amount, onSuccess, onError }) => {
  const { t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    try {
      // In real implementation, integrate with Stripe/Razorpay/PayPal
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment
      const paymentResult = {
        id: 'pay_' + Math.random().toString(36).substr(2, 9),
        status: 'succeeded',
        amount: amount,
        method: paymentMethod
      };
      
      onSuccess(paymentResult);
    } catch (error) {
      onError(error.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Payment Details</h3>
      
      <div className="space-y-4">
        {/* Payment Method Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <div className="grid grid-cols-2 gap-4">
            {['card', 'paypal', 'upi', 'wallet'].map(method => (
              <label key={method} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-green-600 focus:ring-green-500"
                />
                <span className="text-sm capitalize">{method}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Card Details (simplified) */}
        {paymentMethod === 'card' && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Card Number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                placeholder="CVV"
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        )}

        {/* Amount Display */}
        <div className="border-t pt-4">
          <div className="flex justify-between text-lg font-semibold">
            <span>{t('total')}:</span>
            <span>${amount}</span>
          </div>
        </div>

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={processing}
          className={`w-full py-3 rounded-lg font-semibold ${
            processing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {processing ? 'Processing...' : `Pay $${amount}`}
        </button>
      </div>
    </div>
  );
};

// ==================== PAGES ====================

// Home Page
const HomePage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: '🚜',
      title: 'Direct from Farm',
      description: 'Buy directly from local farmers without middlemen'
    },
    {
      icon: '💰',
      title: 'Fair Prices',
      description: 'Better prices for farmers, affordable for buyers'
    },
    {
      icon: '🌍',
      title: 'Multiple Languages',
      description: 'Accessible to farmers and buyers in their preferred language'
    },
    {
      icon: '🎤',
      title: 'Voice Descriptions',
      description: 'Hear directly from farmers about their products'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-6xl font-bold text-gray-800 mb-6"
        >
          {t('welcome')}
        </motion.h1>
        <motion.p 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          {t('tagline')}
        </motion.p>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-x-4"
        >
          <button 
            onClick={() => navigate('/register?role=farmer')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700 transition"
          >
            {t('uploadProduct')}
          </button>
          <button 
            onClick={() => navigate('/products')}
            className="border border-green-600 text-green-600 px-8 py-3 rounded-lg text-lg hover:bg-green-50 transition"
          >
            {t('browseProducts')}
          </button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose FarmConnect?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 rounded-lg bg-green-50 hover:bg-green-100 transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Products Page
const ProductsPage = () => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Mock products data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Organic Tomatoes',
        description: 'Fresh organic tomatoes from local farm',
        price: 2.99,
        category: 'vegetables',
        quantity: 10,
        unit: 'kg',
        organic: true,
        image: 'https://images.unsplash.com/photo-1546470427-e212b7d310a2?w=400',
        voiceOver: true
      },
      {
        id: 2,
        name: 'Fresh Apples',
        description: 'Sweet and crunchy apples',
        price: 1.99,
        category: 'fruits',
        quantity: 15,
        unit: 'kg',
        organic: false,
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
        voiceOver: true
      },
      {
        id: 3,
        name: 'Whole Wheat Flour',
        description: 'Stone ground whole wheat flour',
        price: 3.49,
        category: 'grains',
        quantity: 5,
        unit: 'kg',
        organic: true,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
        voiceOver: false
      }
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const handleFilter = (filters) => {
    let filtered = products;
    
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    
    if (filters.organic) {
      filtered = filtered.filter(product => product.organic);
    }
    
    setFilteredProducts(filtered);
  };

  const handleSort = (sortBy) => {
    const sorted = [...filteredProducts].sort((a, b) => {
      switch (sortBy) {
        case 'priceLowHigh':
          return a.price - b.price;
        case 'priceHighLow':
          return b.price - a.price;
        case 'nameAZ':
          return a.name.localeCompare(b.name);
        case 'newest':
          return b.id - a.id;
        default:
          return 0;
      }
    });
    setFilteredProducts(sorted);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <SearchFilter 
          onSearch={handleSearch}
          onFilter={handleFilter}
          onSort={handleSort}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard 
                  product={product} 
                  onAddToCart={addToCart}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Farmer Dashboard
const FarmerDashboard = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('upload');
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'vegetables',
    quantity: '',
    unit: 'kg',
    organic: false,
    images: []
  });
  const [voiceRecording, setVoiceRecording] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imagePreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setFormData(prev => ({ ...prev, images: [...prev.images, ...imagePreviews] }));
  };

  const handleVoiceRecordingComplete = (audioBlob) => {
    setVoiceRecording(audioBlob);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real implementation, upload to backend
    const newProduct = {
      id: Date.now(),
      ...formData,
      voiceOver: !!voiceRecording
    };
    setProducts(prev => [...prev, newProduct]);
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'vegetables',
      quantity: '',
      unit: 'kg',
      organic: false,
      images: []
    });
    setVoiceRecording(null);
    
    alert('Product uploaded successfully!');
  };

  const stats = [
    { label: t('orders'), value: '24', change: '+12%' },
    { label: t('revenue'), value: '$1,234', change: '+8%' },
    { label: t('customers'), value: '156', change: '+5%' },
    { label: t('products'), value: products.length.toString(), change: '+2%' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('farmerDashboard')}</h1>
          <p className="text-gray-600">Manage your products and track your business</p>
        </div