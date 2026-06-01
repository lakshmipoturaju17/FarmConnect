import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      heroTitle: "Connect Farmers Directly to Buyers",
      heroSubtitle: "Fresh produce straight from farm to your table",
      login: "Login",
      getStarted: "Get Started",
      sellProduce: "Sell Your Produce",
      buyFresh: "Buy Fresh",
      features: "Why Choose FarmConnect?",
      feature1Title: "Direct from Farm",
      feature1Description: "Buy directly from local farmers without middlemen",
      feature2Title: "Fair Prices",
      feature2Description: "Better prices for farmers, affordable for buyers",
      feature3Title: "Multiple Languages",
      feature3Description: "Accessible to farmers and buyers in their preferred language",
      uploadProduct: "Upload Product",
      productName: "Product Name",
      price: "Price",
      description: "Description",
      voiceDescription: "Voice Description",
      startRecording: "Start Recording",
      stopRecording: "Stop Recording",
      productImages: "Product Images",
      freshProduce: "Fresh Produce",
      addToCart: "Add to Cart",
      productUploadSuccess: "Product uploaded successfully!"
    }
  },
  es: {
    translation: {
      heroTitle: "Conectamos Agricultores Directamente con Compradores",
      heroSubtitle: "Productos frescos directamente del campo a tu mesa",
      login: "Iniciar Sesión",
      getStarted: "Comenzar",
      sellProduce: "Vender Productos",
      buyFresh: "Comprar Fresco",
      features: "¿Por qué elegir FarmConnect?",
      feature1Title: "Directo del Campo",
      feature1Description: "Compra directamente de agricultores locales sin intermediarios",
      feature2Title: "Precios Justos",
      feature2Description: "Mejores precios para agricultores, asequible para compradores",
      feature3Title: "Múltiples Idiomas",
      feature3Description: "Accesible para agricultores y compradores en su idioma preferido",
      uploadProduct: "Subir Producto",
      productName: "Nombre del Producto",
      price: "Precio",
      description: "Descripción",
      voiceDescription: "Descripción de Voz",
      startRecording: "Comenzar Grabación",
      stopRecording: "Detener Grabación",
      productImages: "Imágenes del Producto",
      freshProduce: "Productos Frescos",
      addToCart: "Añadir al Carrito",
      productUploadSuccess: "¡Producto subido exitosamente!"
    }
  },
  hi: {
    translation: {
      heroTitle: "किसानों को सीधे खरीदारों से जोड़ें",
      heroSubtitle: "ताजा उपज सीधे खेत से आपके टेबल तक",
      login: "लॉगिन",
      getStarted: "शुरू करें",
      sellProduce: "अपनी उपज बेचें",
      buyFresh: "ताजा खरीदें",
      features: "FarmConnect क्यों चुनें?",
      feature1Title: "सीधे खेत से",
      feature1Description: "बिना बिचौलियों के स्थानीय किसानों से सीधे खरीदें",
      feature2Title: "उचित मूल्य",
      feature2Description: "किसानों के लिए बेहतर कीमत, खरीदारों के लिए सस्ती",
      feature3Title: "कई भाषाएं",
      feature3Description: "किसानों और खरीदारों के लिए उनकी पसंदीदा भाषा में उपलब्ध",
      uploadProduct: "उत्पाद अपलोड करें",
      productName: "उत्पाद का नाम",
      price: "कीमत",
      description: "विवरण",
      voiceDescription: "आवाज विवरण",
      startRecording: "रिकॉर्डिंग शुरू करें",
      stopRecording: "रिकॉर्डिंग रोकें",
      productImages: "उत्पाद छवियां",
      freshProduce: "ताजा उपज",
      addToCart: "कार्ट में जोड़ें",
      productUploadSuccess: "उत्पाद सफलतापूर्वक अपलोड हो गया!"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;