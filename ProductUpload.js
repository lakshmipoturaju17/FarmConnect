import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ProductUpload = () => {
  const { t } = useTranslation();
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    quantity: '',
    unit: 'kg',
    organic: false,
    images: []
  });

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(audioBlob);
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imagePreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setProduct(prev => ({ ...prev, images: [...prev.images, ...imagePreviews] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    Object.keys(product).forEach(key => {
      if (key !== 'images') {
        formData.append(key, product[key]);
      }
    });

    product.images.forEach((image, index) => {
      formData.append('images', image.file);
    });

    if (audioBlob) {
      formData.append('voiceOver', audioBlob);
    }

    // Submit to backend
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        alert(t('productUploadSuccess'));
        // Reset form
      }
    } catch (error) {
      console.error('Error uploading product:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">{t('uploadProduct')}</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              {t('productName')}
            </label>
            <input
              type="text"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              value={product.name}
              onChange={(e) => setProduct({...product, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              {t('price')}
            </label>
            <input
              type="number"
              required
              step="0.01"
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              value={product.price}
              onChange={(e) => setProduct({...product, price: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            {t('description')}
          </label>
          <textarea
            required
            rows={3}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            value={product.description}
            onChange={(e) => setProduct({...product, description: e.target.value})}
          />
        </div>

        {/* Voice Recording Section */}
        <div className="border rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('voiceDescription')}
          </label>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={recording ? stopRecording : startRecording}
              className={`px-4 py-2 rounded ${
                recording ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
              }`}
            >
              {recording ? t('stopRecording') : t('startRecording')}
            </button>
            {audioBlob && (
              <audio controls src={URL.createObjectURL(audioBlob)} className="flex-1" />
            )}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            {t('productImages')}
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="mt-1 block w-full"
          />
          <div className="grid grid-cols-3 gap-4 mt-4">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image.preview}
                alt={`Preview ${index}`}
                className="w-full h-32 object-cover rounded"
              />
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"
        >
          {t('uploadProduct')}
        </motion.button>
      </form>
    </div>
  );
};

export default ProductUpload;