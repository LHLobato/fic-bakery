import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderSection } from './components/OrderSection';
import { OrderToast } from './components/OrderToast';
import { useOrderState } from './hooks/useOrderState';

export function App() {
  const {
    quantities,
    cartItems,
    totalItemsCount,
    catalogTotal,
    customer,
    lastAction,
    incrementItem,
    decrementItem,
    clearCart,
    clearCustomerData,
    updateCustomerField,
  } = useOrderState();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar totalItemsCount={totalItemsCount} />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <MenuSection
            quantities={quantities}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
          />
          <OrderSection
            cartItems={cartItems}
            totalItemsCount={totalItemsCount}
            catalogTotal={catalogTotal}
            customer={customer}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onClearCart={clearCart}
            onClearCustomerData={clearCustomerData}
            onUpdateCustomerField={updateCustomerField}
          />
          <LocationSection />
        </main>

        <Footer />

        <OrderToast
          totalItemsCount={totalItemsCount}
          catalogTotal={catalogTotal}
          lastAction={lastAction}
        />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
