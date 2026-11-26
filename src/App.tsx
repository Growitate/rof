import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureBar } from './components/FeatureBar';
import { Products } from './components/Products';
import { WhyChoose } from './components/WhyChoose';
import { FlavorsSection } from './components/FlavorsSection';
import { QualityRibbon } from './components/QualityRibbon';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { LabReportModal } from './components/LabReportModal';
import { FloatingOrderButton } from './components/FloatingOrderButton';
import { SITE_CONFIG } from './config/siteConfig';

export const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    product: 'ROF PRE LEVEL 7',
    size: '60 SERVINGS',
    flavor: 'TANGY ORANGE',
    price: `₹${SITE_CONFIG.products.preLevel7.servings60.price.toLocaleString()}`,
  });

  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailsConfig, setDetailsConfig] = useState({
    size: '60 SERVINGS',
    flavor: 'TANGY ORANGE',
  });

  const [labReportModalOpen, setLabReportModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenOrderModal = (
    product = 'ROF PRE LEVEL 7',
    size = '60 SERVINGS',
    flavor = 'TANGY ORANGE',
    price = `₹${SITE_CONFIG.products.preLevel7.servings60.price.toLocaleString()}`
  ) => {
    setModalConfig({ product, size, flavor, price });
    setModalOpen(true);
  };

  const handleOpenDetailsModal = (
    size = '60 SERVINGS',
    flavor = 'TANGY ORANGE'
  ) => {
    setDetailsConfig({ size, flavor });
    setDetailsModalOpen(true);
  };

  const handleOpenLabReportModal = () => {
    setLabReportModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#060b18] text-white flex flex-col font-body selection:bg-blue-600 selection:text-white relative">
      {/* Top Navbar */}
      <Navbar 
        onOpenOrderModal={handleOpenOrderModal} 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="flex-grow pb-16 sm:pb-0">
        {/* Hero Section */}
        <Hero onOpenOrderModal={handleOpenOrderModal} />

        {/* Feature Ribbon 1 */}
        <FeatureBar />

        {/* Products Section */}
        <Products onOpenOrderModal={handleOpenOrderModal} onOpenDetailsModal={handleOpenDetailsModal} />

        {/* Why Choose ROF Nutrition / The ROF Adventure */}
        <WhyChoose 
          onOpenDetailsModal={handleOpenDetailsModal} 
          onOpenLabReportModal={handleOpenLabReportModal}
          onOpenOrderModal={handleOpenOrderModal} 
        />

        {/* Flavors Section (Creative Flavor Showcase) */}
        <FlavorsSection onOpenOrderModal={handleOpenOrderModal} />

        {/* Quality & Science Ribbon */}
        <QualityRibbon />

        {/* CTA Banner */}
        <CtaSection onOpenOrderModal={handleOpenOrderModal} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Continuously Floating WhatsApp Order Button on Phone View (Hidden when any modal or full-screen menu is open) */}
      {!mobileMenuOpen && !modalOpen && !detailsModalOpen && !labReportModalOpen && (
        <FloatingOrderButton onOpenOrderModal={handleOpenOrderModal} />
      )}

      {/* Order Checkout Modal */}
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProduct={modalConfig.product}
        initialSize={modalConfig.size}
        initialFlavor={modalConfig.flavor}
        initialPrice={modalConfig.price}
      />

      {/* Product Nutrition & Ingredients Details Modal */}
      <ProductDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        onOpenOrderModal={handleOpenOrderModal}
        initialFlavor={detailsConfig.flavor}
        initialSize={detailsConfig.size}
      />

      {/* Official Certified Lab Test Report Modal */}
      <LabReportModal
        isOpen={labReportModalOpen}
        onClose={() => setLabReportModalOpen(false)}
      />
    </div>
  );
};

export default App;
