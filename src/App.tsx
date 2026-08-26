import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CheckoutModal } from './components/CheckoutModal';
import { HomeScreen } from './views/HomeScreen';
import { CollectionsScreen } from './views/CollectionsScreen';
import { ProductDetailScreen } from './views/ProductDetailScreen';
import { AboutScreen } from './views/AboutScreen';
import { ContactScreen } from './views/ContactScreen';
import { JournalScreen } from './views/JournalScreen';
import { PRODUCTS, LOOKBOOK_ITEMS } from './data/products';
import { Screen, Product, CartItem, ProductColor } from './types';
import { Check } from 'lucide-react';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('tailored-wool-blazer');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen, selectedProductId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleNavigate = (screen: Screen, productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    setCurrentScreen(screen);
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentScreen('product-detail');
  };

  const handleAddToCart = (product: Product, color: ProductColor, size: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor.name === color.name &&
          item.selectedSize === size
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${color.name}-${size}-${Date.now()}`,
          product,
          selectedColor: color,
          selectedSize: size,
          quantity: 1
        };
        return [...prevCart, newItem];
      }
    });

    showToast(`Added ${product.name} (${size}, ${color.name}) to bag`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors[0];
    const defaultSize = product.availableSizes[0] || product.sizes[0];
    handleAddToCart(product, defaultColor, defaultSize);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const currentProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F3] text-[#1A1A1A]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#F9F8F3] px-5 py-3.5 shadow-2xl border border-[#333] flex items-center space-x-3 text-xs font-medium animate-fadeIn">
          <span className="w-4 h-4 bg-[#4A0E0E] text-white flex items-center justify-center">
            <Check size={12} />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Primary Sticky Header */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        cart={cart}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {currentScreen === 'home' && (
          <HomeScreen
            products={PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentScreen === 'shop' && (
          <CollectionsScreen
            products={PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentScreen === 'new-in' && (
          <CollectionsScreen
            products={PRODUCTS.filter((p) => p.isNew)}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentScreen === 'collections' && (
          <CollectionsScreen
            products={PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentScreen === 'product-detail' && (
          <ProductDetailScreen
            product={currentProduct}
            allProducts={PRODUCTS}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
          />
        )}

        {currentScreen === 'about' && (
          <AboutScreen
            lookbookItems={LOOKBOOK_ITEMS}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentScreen === 'contact' && <ContactScreen />}

        {currentScreen === 'journal' && <JournalScreen onNavigate={handleNavigate} />}
      </main>

      {/* Modals and Drawers */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onSelectProduct={handleSelectProduct}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={handleSelectProduct}
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        onCompleteOrder={handleClearCart}
      />

      {/* Primary Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
