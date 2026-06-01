import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl font-bold text-green-600"
            >
              🌾 FarmConnect
            </motion.div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <Link to="/login" className="text-gray-700 hover:text-green-600">
                {t('login')}
              </Link>
              <Link 
                to="/register" 
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                {t('getStarted')}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold text-gray-800 mb-6"
        >
          {t('heroTitle')}
        </motion.h1>
        <motion.p 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          {t('heroSubtitle')}
        </motion.p>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-x-4"
        >
          <Link 
            to="/farmer/dashboard" 
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700"
          >
            {t('sellProduce')}
          </Link>
          <Link 
            to="/products" 
            className="border border-green-600 text-green-600 px-8 py-3 rounded-lg text-lg hover:bg-green-50"
          >
            {t('buyFresh')}
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            {t('features')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 rounded-lg bg-green-50"
              >
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-semibold mb-2">
                  {t(`feature${item}Title`)}
                </h3>
                <p className="text-gray-600">
                  {t(`feature${item}Description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;