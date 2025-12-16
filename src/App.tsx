<<<<<<< HEAD
import { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, Truck, Shield, Bug, Droplets, CheckCircle, Star, Zap, Target, Award, Facebook, Instagram } from 'lucide-react';
=======
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Phone, Mail, MessageCircle, Truck, Shield, Bug, Droplets, CheckCircle } from 'lucide-react';
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
import { supabase } from './lib/supabase';

interface Product {
  id: string;
  name: string;
  volume: string;
  price: number;
  quantity: number;
}

interface Municipality {
  name: string;
  zone: 'abidjan' | 'outlying' | 'outside';
  deliveryFee: number;
}

const municipalities: Municipality[] = [
  // Abidjan - 1,500 CFA
  { name: 'Abobo', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Adjamé', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Attécoubé', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Cocody', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Koumassi', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Marcory', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Le Plateau', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Port-Bouët', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Treichville', zone: 'abidjan', deliveryFee: 1500 },
  { name: 'Yopougon', zone: 'abidjan', deliveryFee: 1500 },
  // Outlying - 2,000 CFA
  { name: 'Anyama', zone: 'outlying', deliveryFee: 2000 },
  { name: 'Bingerville', zone: 'outlying', deliveryFee: 2000 },
  { name: 'Songon', zone: 'outlying', deliveryFee: 2000 },
  // Outside Abidjan - 3,000 CFA
  { name: 'Autres communes (Hors Abidjan)', zone: 'outside', deliveryFee: 3000 },
];

function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: '100ml', name: 'Sniper DDVP 100ml', volume: '100ml', price: 2500, quantity: 0 },
    { id: '250ml', name: 'Sniper DDVP 250ml', volume: '250ml', price: 5000, quantity: 0 },
  ]);
  
  const [dosingKitQuantity, setDosingKitQuantity] = useState(0);
  const [selectedMunicipality, setSelectedMunicipality] = useState<Municipality | null>(null);
  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    phone: ''
  });
  
  const [totals, setTotals] = useState({
    subtotal: 0,
    dosingKit: 0,
    delivery: 0,
    total: 0,
    isFreeDelivery: false
  });
  
  const [productImageUrl, setProductImageUrl] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>('');
<<<<<<< HEAD
  const [showImageModal, setShowImageModal] = useState(false);
=======
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119

  const dosingKitPrice = 1000;

  // Get product image from Supabase Storage
  useEffect(() => {
    const getProductImage = async () => {
      try {
        const { data } = supabase.storage
          .from('products')
<<<<<<< HEAD
          .getPublicUrl('sniper_bottle.png');
=======
          .getPublicUrl('sniper_bottle.jpg');
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
        
        setProductImageUrl(data.publicUrl);
      } catch (error) {
        console.error('Error loading product image:', error);
<<<<<<< HEAD
=======
        // Fallback to placeholder if image fails to load
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
        setProductImageUrl('https://via.placeholder.com/200x200?text=Sniper+DDVP');
      }
    };
    
    const getLogo = async () => {
      try {
        const { data } = supabase.storage
          .from('products')
<<<<<<< HEAD
          .getPublicUrl('stopunaise.jpg');
=======
          .getPublicUrl('logo_stopunaise.png');
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
        
        setLogoUrl(data.publicUrl);
      } catch (error) {
        console.error('Error loading logo:', error);
      }
    };
    
    getProductImage();
    getLogo();
  }, []);
<<<<<<< HEAD

=======
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
  const updateProductQuantity = (productId: string, newQuantity: number) => {
    setProducts(products.map(product => 
      product.id === productId ? { ...product, quantity: Math.max(0, newQuantity) } : product
    ));
  };

  const calculateTotals = () => {
    const subtotal = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const dosingKit = dosingKitQuantity * dosingKitPrice;
    
    // Check for free delivery (500ml or more total volume)
    const totalVolume = products.reduce((sum, product) => {
      const volume = parseInt(product.volume.replace('ml', ''));
      return sum + (volume * product.quantity);
    }, 0);
    const isFreeDelivery = totalVolume >= 500;
    
    // Only add delivery fee if municipality is selected and delivery is not free
    const delivery = selectedMunicipality ? (isFreeDelivery ? 0 : selectedMunicipality.deliveryFee) : 0;
    const total = subtotal + dosingKit + delivery;
    
    setTotals({
      subtotal,
      dosingKit,
      delivery,
      total,
      isFreeDelivery
    });
  };

  useEffect(() => {
    calculateTotals();
  }, [products, dosingKitQuantity, selectedMunicipality]);

  const generateOrderSummary = () => {
    const orderItems = products.filter(p => p.quantity > 0)
      .map(p => `${p.name} x${p.quantity} = ${(p.price * p.quantity).toLocaleString()} CFA`)
      .join('\n');
    
    const dosingKitText = dosingKitQuantity > 0 ? `Kit de dosage x${dosingKitQuantity}: ${(dosingKitQuantity * dosingKitPrice).toLocaleString()} CFA` : '';
    const deliveryText = totals.isFreeDelivery
      ? `Livraison: GRATUITE (500ml ou plus)` 
      : `Livraison (${selectedMunicipality?.name}): ${totals.delivery.toLocaleString()} CFA`;
    
    return `🛒 COMMANDE SNIPER DDVP

👤 Client: ${customerInfo.fullName}
📱 Téléphone: ${customerInfo.phone}
📍 Commune: ${selectedMunicipality?.name}

📦 Produits:
${orderItems}

${dosingKitText}
${deliveryText}

💰 TOTAL: ${totals.total.toLocaleString()} CFA FRANCS

Merci pour votre commande !`;
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(generateOrderSummary());
    const whatsappUrl = `https://wa.me/+2250556520604?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

<<<<<<< HEAD
=======
  const handleEmailOrder = () => {
    const subject = encodeURIComponent('Commande Sniper DDVP');
    const body = encodeURIComponent(generateOrderSummary());
    const emailUrl = `mailto:stopunaise225@gmail.com?subject=${subject}&body=${body}`;
    window.open(emailUrl, '_blank');
  };

>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
  const isOrderValid = () => {
    const hasProducts = products.some(p => p.quantity > 0);
    const hasCustomerInfo = customerInfo.fullName.trim() && customerInfo.phone.trim();
    const hasMunicipality = selectedMunicipality !== null;
    return hasProducts && hasCustomerInfo && hasMunicipality;
  };

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="h-14 w-14 object-contain rounded-full shadow-lg ring-2 ring-blue-200" />
                ) : (
                  <div className="h-14 w-14 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-lg">
                    <Bug className="h-8 w-8 text-white" />
                  </div>
                )}
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Stopunaise
                </h1>
                <p className="text-xs text-gray-500">Protection Professionnelle</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-3">
                <a
                  href="https://www.facebook.com/stopunaise"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors shadow-md"
                >
                  <Facebook className="h-4 w-4 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full flex items-center justify-center transition-all shadow-md"
                >
                  <Instagram className="h-4 w-4 text-white" />
                </a>
                <a
                  href="https://tiktok.com/@stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-colors shadow-md"
                >
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
              <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full shadow-lg">
                <Shield className="h-4 w-4" />
                <span className="text-sm font-medium">Garantie 100%</span>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
=======
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="h-12 w-12 object-contain" />
              ) : (
                <Bug className="h-8 w-8 text-red-600" />
              )}
              
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Protection Garantie</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
<<<<<<< HEAD
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-20 w-32 h-32 bg-purple-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-pink-400/20 rounded-full blur-xl animate-pulse"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-2xl animate-bounce">
            <Zap className="mr-2 h-4 w-4" />
            NOUVEAU PRODUIT RÉVOLUTIONNAIRE
            <Zap className="ml-2 h-4 w-4" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent drop-shadow-2xl">
            Sniper DDVP
          </h2>
          
          <p className="text-2xl md:text-3xl mb-12 opacity-95 font-light leading-relaxed">
            La solution <span className="font-bold text-yellow-300">RADICALE</span> contre les nuisibles!
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Efficacité Immédiate</h3>
              <p className="text-sm opacity-80">Action rapide en quelques minutes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Target className="h-8 w-8 text-green-400 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Longue Durée</h3>
              <p className="text-sm opacity-80">Protection jusqu'à 6 mois</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Award className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Usage Professionnel</h3>
              <p className="text-sm opacity-80">Formule concentrée premium</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center space-y-6">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-full font-bold text-lg shadow-2xl animate-pulse">
              🔥 OFFRE LIMITÉE - LIVRAISON GRATUITE DÈS 500ML 🔥
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-white/80 text-sm font-medium">Suivez-nous :</span>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/stopunaise"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110"
                >
                  <Facebook className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://tiktok.com/@stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black transition-all duration-300 transform hover:scale-110"
                >
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
=======
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="mr-2">🆕</span>
            NOUVEAU PRODUIT
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sniper DDVP
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            La solution radicale contre les nuisibles!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Efficacité immédiate</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Longue durée</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Usage professionnel</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
            </div>
          </div>
        </div>
      </section>

      {/* Product Selection */}
<<<<<<< HEAD
      <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Choisissez votre format
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Sélectionnez la quantité parfaite pour éliminer tous vos nuisibles
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <div key={product.id} className={`group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 border-2 border-gray-200 hover:border-blue-400 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${product.quantity > 0 ? 'ring-4 ring-blue-300 border-blue-400 shadow-xl' : ''}`}>
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse">
                      ⭐ PLUS POPULAIRE
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className="inline-block bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-6 shadow-lg">
                    🔥 NOUVEAU
                  </div>
                  
                  <div 
                    className="relative w-56 h-56 mx-auto mb-6 cursor-pointer product-image-container"
                    onClick={() => setShowImageModal(true)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
                    <div className="relative w-full h-full bg-white rounded-3xl overflow-hidden border-4 border-white shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                      <img 
                        src={productImageUrl || 'https://via.placeholder.com/300x300?text=Loading...'}
                        alt={product.name}
                        className="w-full h-full object-contain p-6 product-image transition-all duration-500 ease-out group-hover:scale-125"
                        style={{
                          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                        }}
                      />
                      {/* Overlay effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                      
                      {/* Hover instruction */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                          Cliquer pour agrandir
                        </div>
                      </div>
                    </div>
                    {product.quantity > 0 && (
                      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm animate-bounce shadow-lg">
                        {product.quantity}
                      </div>
                    )}
                    {/* Zoom indicator */}
                    <div className="absolute bottom-3 right-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                  
                  <h4 className="text-2xl font-black text-gray-900 mb-3">{product.name}</h4>
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <span className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {product.price.toLocaleString()}
                    </span>
                    <span className="text-lg font-bold text-gray-600">CFA</span>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-4 py-2 inline-block mb-6">
                    <span className="text-sm font-bold text-blue-800">{product.volume} - Format {index === 0 ? 'Compact' : 'Familial'}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-6">
                  <button
                    onClick={() => updateProductQuantity(product.id, product.quantity - 1)}
                    className="w-12 h-12 bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={product.quantity <= 0}
                  >
                    <span className="text-xl font-bold">−</span>
                  </button>
                  
                  <div className="text-center">
                    <span className="text-3xl font-black w-20 inline-block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {product.quantity}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.quantity > 0 ? `Total: ${(product.price * product.quantity).toLocaleString()} CFA` : 'Quantité'}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => updateProductQuantity(product.id, product.quantity + 1)}
                    className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
                  >
                    <span className="text-xl font-bold">+</span>
=======
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Choisissez votre format</h3>
            <p className="text-lg text-gray-600">Sélectionnez la quantité adaptée à vos besoins</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {products.map((product) => (
              <div key={product.id} className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200 hover:border-blue-500 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                    NOUVEAU
                  </div>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-xl overflow-hidden bg-white border border-gray-200">
                    <img 
                      src={productImageUrl || 'https://via.placeholder.com/200x200?text=Loading...'}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h4>
                  <p className="text-3xl font-bold text-blue-600 mb-4">{product.price.toLocaleString()} CFA</p>
                </div>
                
                <div className="flex items-center justify-center space-x-4">
                  <button
                    onClick={() => updateProductQuantity(product.id, product.quantity - 1)}
                    className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                    disabled={product.quantity <= 0}
                  >
                    <span className="text-lg font-bold">−</span>
                  </button>
                  <span className="text-2xl font-bold w-16 text-center">{product.quantity}</span>
                  <button
                    onClick={() => updateProductQuantity(product.id, product.quantity + 1)}
                    className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <span className="text-lg font-bold">+</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dosing Kit Option */}
<<<<<<< HEAD
          <div className="max-w-3xl mx-auto mt-16">
            <div className={`relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-blue-200 hover:border-purple-300 transition-all duration-500 transform hover:scale-105 ${dosingKitQuantity > 0 ? 'ring-4 ring-purple-300 border-purple-400 shadow-2xl' : 'shadow-lg'}`}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  💎 ACCESSOIRE PREMIUM
                </div>
              </div>
              
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                  <Droplets className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-2xl font-black text-gray-900 mb-2">Kit de dosage professionnel</h4>
                <p className="text-gray-600 mb-4 max-w-md mx-auto">
                  Équipement de précision pour un dosage sécurisé et optimal
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {dosingKitPrice.toLocaleString()}
                  </span>
                  <span className="text-lg font-bold text-gray-600">CFA / unité</span>
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-6">
                <button
                  onClick={() => setDosingKitQuantity(Math.max(0, dosingKitQuantity - 1))}
                  className="w-12 h-12 bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={dosingKitQuantity <= 0}
                >
                  <span className="text-xl font-bold">−</span>
                </button>
                
                <div className="text-center">
                  <span className="text-3xl font-black w-20 inline-block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {dosingKitQuantity}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    {dosingKitQuantity > 0 ? `Total: ${(dosingKitQuantity * dosingKitPrice).toLocaleString()} CFA` : 'Aucun kit'}
                  </p>
                </div>
                
                <button
                  onClick={() => setDosingKitQuantity(dosingKitQuantity + 1)}
                  className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
                >
                  <span className="text-xl font-bold">+</span>
                </button>
              </div>
              
              {dosingKitQuantity > 0 && (
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-bold">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Kit ajouté à votre commande
                  </div>
                </div>
              )}
=======
          <div className="max-w-2xl mx-auto mt-12 bg-blue-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Droplets className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-medium text-gray-900">Kit de dosage professionnel</span>
              </div>
              <span className="text-lg font-bold text-blue-600">{dosingKitPrice.toLocaleString()} CFA / unité</span>
            </div>
            <p className="text-sm text-gray-600 mb-4">Kit professionnel pour un dosage précis et sécurisé</p>
            
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setDosingKitQuantity(Math.max(0, dosingKitQuantity - 1))}
                className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                disabled={dosingKitQuantity <= 0}
              >
                <span className="text-lg font-bold">−</span>
              </button>
              <div className="text-center">
                <span className="text-2xl font-bold w-16 inline-block">{dosingKitQuantity}</span>
                <p className="text-xs text-gray-500 mt-1">
                  {dosingKitQuantity > 0 ? `Total: ${(dosingKitQuantity * dosingKitPrice).toLocaleString()} CFA` : 'Aucun kit'}
                </p>
              </div>
              <button
                onClick={() => setDosingKitQuantity(dosingKitQuantity + 1)}
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-lg font-bold">+</span>
              </button>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
            </div>
          </div>
        </div>
      </section>

      {/* Order Form */}
<<<<<<< HEAD
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Informations de livraison
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Remplissez vos coordonnées pour finaliser votre commande
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-gray-200">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
=======
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Informations de livraison</h3>
            <p className="text-lg text-gray-600">Remplissez vos coordonnées pour finaliser votre commande</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                  Nom complet *
                </label>
                <input
                  type="text"
                  value={customerInfo.fullName}
                  onChange={(e) => setCustomerInfo({...customerInfo, fullName: e.target.value})}
<<<<<<< HEAD
                  className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-lg"
=======
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                  placeholder="Votre nom complet"
                />
              </div>
              <div>
<<<<<<< HEAD
                <label className="block text-sm font-bold text-gray-700 mb-3">
=======
                <label className="block text-sm font-medium text-gray-700 mb-2">
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                  Numéro de téléphone *
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
<<<<<<< HEAD
                  className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-lg"
=======
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                  placeholder="+225 XX XX XX XX XX"
                />
              </div>
            </div>

<<<<<<< HEAD
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3">
=======
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                Commune de livraison *
              </label>
              <select
                value={selectedMunicipality?.name || ''}
                onChange={(e) => {
                  const municipality = municipalities.find(m => m.name === e.target.value);
                  setSelectedMunicipality(municipality || null);
                }}
<<<<<<< HEAD
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-lg"
=======
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
              >
                <option value="">Sélectionnez votre commune</option>
                <optgroup label="Abidjan (1,500 CFA)">
                  {municipalities.filter(m => m.zone === 'abidjan').map(m => (
                    <option key={m.name} value={m.name}>{m.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Communes périphériques (2,000 CFA)">
                  {municipalities.filter(m => m.zone === 'outlying').map(m => (
                    <option key={m.name} value={m.name}>{m.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Hors Abidjan (3,000 CFA)">
                  {municipalities.filter(m => m.zone === 'outside').map(m => (
                    <option key={m.name} value={m.name}>{m.name}</option>
                  ))}
                </optgroup>
              </select>
<<<<<<< HEAD
              
              {/* Note d'information sur les tarifs de livraison */}
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-amber-800 mb-1">Information importante</h4>
                    <p className="text-sm text-amber-700 leading-relaxed">
                      Pour les livraisons à <span className="font-semibold">Abobo, Yopougon, Port-Bouët</span> et les <span className="font-semibold">communes périphériques</span>, 
                      le coût de la livraison pourrait subir une modification en fonction des zones spécifiques. 
                      Le tarif final sera confirmé lors de la validation de votre commande.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {selectedMunicipality && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-bold text-blue-900 text-lg">Information de livraison</span>
                </div>
                <p className="text-blue-700 font-medium">
                  Livraison à {selectedMunicipality.name}: {selectedMunicipality.deliveryFee.toLocaleString()} CFA
                  {(['Abobo', 'Yopougon', 'Port-Bouët'].includes(selectedMunicipality.name) || selectedMunicipality.zone === 'outlying') && (
                    <span className="text-amber-600 font-medium ml-2">*</span>
                  )}
                </p>
                {(['Abobo', 'Yopougon', 'Port-Bouët'].includes(selectedMunicipality.name) || selectedMunicipality.zone === 'outlying') && (
                  <p className="text-amber-700 text-sm mt-2 italic">
                    * Tarif susceptible de modification selon la zone spécifique
                  </p>
                )}
                {totals.isFreeDelivery && (
                  <p className="text-green-700 font-bold mt-2 text-lg">
=======
            </div>

            {/* Delivery Info */}
            {selectedMunicipality && (
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Truck className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Information de livraison</span>
                </div>
                <p className="text-sm text-blue-700">
                  Livraison à {selectedMunicipality.name}: {selectedMunicipality.deliveryFee.toLocaleString()} CFA
                </p>
                {totals.isFreeDelivery && (
                  <p className="text-sm text-green-700 font-medium mt-1">
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                    🎉 Livraison GRATUITE (500ml ou plus)
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Price Summary */}
<<<<<<< HEAD
      <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-2xl border-2 border-gray-200">
            <h3 className="text-3xl font-black text-gray-900 mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Récapitulatif de commande
            </h3>
            
            <div className="space-y-6">
              {products.filter(p => p.quantity > 0).map(product => (
                <div key={product.id} className="flex justify-between items-center py-4 border-b-2 border-gray-200">
                  <span className="text-gray-700 font-medium text-lg">{product.name} x{product.quantity}</span>
                  <span className="font-black text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {(product.price * product.quantity).toLocaleString()} CFA
                  </span>
=======
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Récapitulatif de commande</h3>
            
            <div className="space-y-4">
              {products.filter(p => p.quantity > 0).map(product => (
                <div key={product.id} className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">{product.name} x{product.quantity}</span>
                  <span className="font-medium">{(product.price * product.quantity).toLocaleString()} CFA</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                </div>
              ))}
              
              {dosingKitQuantity > 0 && (
<<<<<<< HEAD
                <div className="flex justify-between items-center py-4 border-b-2 border-gray-200">
                  <span className="text-gray-700 font-medium text-lg">Kit de dosage x{dosingKitQuantity}</span>
                  <span className="font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {(dosingKitQuantity * dosingKitPrice).toLocaleString()} CFA
                  </span>
=======
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Kit de dosage x{dosingKitQuantity}</span>
                  <span className="font-medium">{(dosingKitQuantity * dosingKitPrice).toLocaleString()} CFA</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                </div>
              )}
              
              {selectedMunicipality && (
<<<<<<< HEAD
                <div className="flex justify-between items-center py-4 border-b-2 border-gray-200">
                  <span className="text-gray-700 font-medium text-lg">
                    Livraison {totals.isFreeDelivery ? '(GRATUITE - 500ml+)' : `(${selectedMunicipality.name})`}
                  </span>
                  <span className={`font-black text-xl ${totals.isFreeDelivery ? 'text-green-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'}`}>
=======
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">
                    Livraison {totals.isFreeDelivery ? '(GRATUITE - 500ml+)' : `(${selectedMunicipality.name})`}
                  </span>
                  <span className={`font-medium ${totals.isFreeDelivery ? 'text-green-600' : ''}`}>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
                    {totals.isFreeDelivery ? '0' : totals.delivery.toLocaleString()} CFA
                  </span>
                </div>
              )}
              
<<<<<<< HEAD
              <div className="flex justify-between items-center pt-6 border-t-4 border-gray-300">
                <span className="text-2xl font-black text-gray-900">TOTAL</span>
                <span className="text-4xl font-black bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {totals.total.toLocaleString()} CFA
                </span>
=======
              <div className="flex justify-between items-center pt-4 border-t-2 border-gray-300">
                <span className="text-xl font-bold text-gray-900">TOTAL</span>
                <span className="text-2xl font-bold text-blue-600">{totals.total.toLocaleString()} CFA</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Finalization */}
<<<<<<< HEAD
      <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Finaliser votre commande
          </h3>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Un clic et votre commande sera envoyée directement via WhatsApp
          </p>
          
          <div className="flex justify-center mb-8">
            <button
              onClick={handleWhatsAppOrder}
              disabled={!isOrderValid()}
              className={`group relative flex items-center justify-center space-x-3 px-12 py-6 rounded-2xl font-bold text-lg transition-all duration-300 transform shadow-2xl ${
                isOrderValid() 
                  ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:scale-105 animate-pulse' 
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="h-6 w-6" />
              <span>Commander via WhatsApp</span>
              {isOrderValid() && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold animate-bounce">
                  !
                </div>
              )}
=======
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Finaliser votre commande</h3>
          
          <div className="flex justify-center">
            <button
              onClick={handleWhatsAppOrder}
              disabled={!isOrderValid()}
              className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-4 rounded-xl font-medium transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Commander via WhatsApp</span>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
            </button>
          </div>
          
          {!isOrderValid() && (
<<<<<<< HEAD
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center mb-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold">!</span>
                </div>
              </div>
              <p className="text-red-700 font-medium text-sm">
                Pour continuer, veuillez :
              </p>
              <ul className="text-red-600 text-sm mt-2 space-y-1">
                <li>• Sélectionner au moins un produit</li>
                <li>• Remplir vos informations personnelles</li>
                <li>• Choisir votre commune de livraison</li>
              </ul>
            </div>
          )}
          
          {isOrderValid() && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center mb-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-green-700 font-bold">
                🎉 Votre commande est prête !
              </p>
              <p className="text-green-600 text-sm mt-1">
                Cliquez sur le bouton pour envoyer via WhatsApp
              </p>
            </div>
=======
            <p className="text-red-600 mt-4 text-sm">
              Veuillez sélectionner au moins un produit, remplir vos informations et choisir une commune de livraison.
            </p>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
          )}
        </div>
      </section>

      {/* Footer */}
<<<<<<< HEAD
      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white py-16 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="relative">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="h-12 w-12 object-contain rounded-full shadow-lg ring-2 ring-blue-400" />
                ) : (
                  <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-lg">
                    <Bug className="h-6 w-6 text-white" />
                  </div>
                )}
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-3xl font-black bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Stopunaise
                </h3>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            
            <p className="text-xl text-blue-200 mb-8 font-light">
              Protection professionnelle garantie depuis 2020
            </p>
            
            {/* Social Media Links */}
            <div className="mb-12">
              <h4 className="text-lg font-bold text-white mb-6">Suivez-nous sur les réseaux sociaux</h4>
              <div className="flex justify-center space-x-6">
                <a
                  href="https://www.facebook.com/stopunaise"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
                >
                  <Facebook className="h-8 w-8 text-white group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.instagram.com/stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
                >
                  <Instagram className="h-8 w-8 text-white group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://tiktok.com/@stopunaise225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-black transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
                >
                  <svg className="h-8 w-8 text-white group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
              <p className="text-blue-200 text-sm mt-4 text-center">
                Découvrez nos conseils et actualités sur la lutte contre les nuisibles
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h4 className="font-bold text-lg mb-2">Appelez-nous</h4>
                <p className="text-blue-200 text-sm mb-2">Service client disponible</p>
                <div className="space-y-1">
                  <p className="text-white font-medium">+225 05 84 75 37 43</p>
                  <p className="text-white font-medium">+225 05 56 52 06 04</p>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h4 className="font-bold text-lg mb-2">Écrivez-nous</h4>
                <p className="text-blue-200 text-sm mb-2">Support par email</p>
                <p className="text-white font-medium">stopunaise225@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-blue-200 text-sm">
              © 2024 Stopunaise. Tous droits réservés. | Protection professionnelle contre les nuisibles
            </p>
          </div>
        </div>
      </footer>

      {/* Image Modal */}
      {showImageModal && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-4 -right-4 bg-white text-gray-800 rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-black text-gray-900 mb-2">Sniper DDVP</h3>
                <p className="text-gray-600">Insecticide professionnel haute efficacité</p>
              </div>
              
              <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-6">
                <img 
                  src={productImageUrl || 'https://via.placeholder.com/400x400?text=Loading...'}
                  alt="Sniper DDVP - Vue détaillée"
                  className="w-full max-w-md mx-auto object-contain"
                  style={{
                    filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))'
                  }}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-blue-50 rounded-xl p-4">
                  <h4 className="font-bold text-blue-900 mb-2">Format 100ml</h4>
                  <p className="text-blue-700">Idéal pour usage domestique</p>
                  <p className="font-bold text-blue-900 mt-1">2,500 CFA</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <h4 className="font-bold text-purple-900 mb-2">Format 250ml</h4>
                  <p className="text-purple-700">Format familial économique</p>
                  <p className="font-bold text-purple-900 mt-1">5,000 CFA</p>
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowImageModal(false)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-2xl font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
=======
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="h-6 w-6 object-contain" />
            ) : (
              <Bug className="h-6 w-6" />
            )}
            <span className="text-xl font-bold">Stopunaise</span>
          </div>
          <p className="text-gray-400 mb-4">Protection professionnelle garantie</p>
          <div className="flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span className="text-sm">+225 05 84 75 37 43 / 05 56 52 06 04</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span className="text-sm">stopunaise225@gmail.com</span>
            </div>
          </div>
        </div>
      </footer>
>>>>>>> f96d4a8f91fad3f8d5e9afc41515a07880f2b119
    </div>
  );
}

export default App;