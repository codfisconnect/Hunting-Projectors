import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HomePage } from '../pages/Home/HomePage';
const ProductsPage = lazy(() => import('../pages/Products/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailsPage = lazy(() => import('../pages/ProductDetails/ProductDetailsPage').then(m => ({ default: m.ProductDetailsPage })));
const ComparePage = lazy(() => import('../pages/Compare/ComparePage').then(m => ({ default: m.ComparePage })));
const ProjectorFinderPage = lazy(() => import('../pages/ProjectorFinder/ProjectorFinderPage').then(m => ({ default: m.ProjectorFinderPage })));
const ExperiencePage = lazy(() => import('../pages/Experience/ExperiencePage').then(m => ({ default: m.ExperiencePage })));
const AboutPage = lazy(() => import('../pages/About/AboutPage').then(m => ({ default: m.AboutPage })));
const SupportPage = lazy(() => import('../pages/Support/SupportPage').then(m => ({ default: m.SupportPage })));
const ContactPage = lazy(() => import('../pages/Contact/ContactPage').then(m => ({ default: m.ContactPage })));
const FAQPage = lazy(() => import('../pages/FAQ/FAQPage').then(m => ({ default: m.FAQPage })));
const WarrantyPage = lazy(() => import('../pages/Warranty/WarrantyPage').then(m => ({ default: m.WarrantyPage })));
const ShippingPage = lazy(() => import('../pages/Shipping/ShippingPage').then(m => ({ default: m.ShippingPage })));
const RefundPage = lazy(() => import('../pages/Refund/RefundPage').then(m => ({ default: m.RefundPage })));
const PrivacyPage = lazy(() => import('../pages/Privacy/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('../pages/Terms/TermsPage').then(m => ({ default: m.TermsPage })));
const LoginPage = lazy(() => import('../pages/Auth/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../pages/Auth/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ResetPasswordPage = lazy(() => import('../pages/Auth/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const AccountPage = lazy(() => import('../pages/Account/AccountPage').then(m => ({ default: m.AccountPage })));
const CheckoutPage = lazy(() => import('../pages/Checkout/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const OrdersPage = lazy(() => import('../pages/Orders/OrdersPage').then(m => ({ default: m.OrdersPage })));
const AdminDashboardPage = lazy(() => import('../pages/Admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const HomeProjectorsPage = lazy(() => import('../pages/Marketing/HomeProjectorsPage').then(m => ({ default: m.HomeProjectorsPage })));
const BusinessProjectorsPage = lazy(() => import('../pages/Marketing/BusinessProjectorsPage').then(m => ({ default: m.BusinessProjectorsPage })));

const TITLES: Record<string, string> = {
  '/': 'Hunting Projector by Nap Computers Electronicss',
  '/products': 'Projectors | Hunting Projector',
  '/compare': 'Compare Projectors | Hunting Projector',
  '/projector-finder': 'Projector Finder | Hunting Projector',
  '/experience': 'Experience | Hunting Projector',
  '/about': 'About | Hunting Projector',
  '/support': 'Support | Hunting Projector',
  '/contact': 'Contact | Hunting Projector',
  '/faq': 'FAQ | Hunting Projector',
  '/login': 'Login | Hunting Projector',
  '/register': 'Register | Hunting Projector',
  '/reset-password': 'Reset Password | Hunting Projector',
  '/account': 'My Account | Hunting Projector',
  '/checkout': 'Checkout | Hunting Projector',
  '/orders': 'My Orders | Hunting Projector',
  '/admin': 'Admin | Hunting Projector',
};

function ScrollAndTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const t = TITLES[pathname];
    if (t) document.title = t;
  }, [pathname]);
  return null;
}

interface AppRoutesProps {
  onOpenEnquiry: (productName?: string) => void;
}

export const AppRoutes: React.FC<AppRoutesProps> = ({ onOpenEnquiry }) => (
  <>
    <ScrollAndTitle />
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading…</div>}>
      <Routes>
      <Route path="/" element={<HomePage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/products" element={<ProductsPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/products/:slug" element={<ProductDetailsPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/compare" element={<ComparePage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/projector-finder" element={<ProjectorFinderPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/experience" element={<ExperiencePage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/about" element={<AboutPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/support" element={<SupportPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FAQPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/warranty" element={<WarrantyPage />} />
      <Route path="/shipping" element={<ShippingPage />} />
      <Route path="/refund" element={<RefundPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      
      {/* Customer Commerce Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage />} />

      {/* Marketing Campaign Landing Pages */}
      <Route path="/home-projectors" element={<HomeProjectorsPage onOpenEnquiry={onOpenEnquiry} />} />
      <Route path="/business-projectors" element={<BusinessProjectorsPage onOpenEnquiry={onOpenEnquiry} />} />

      {/* Admin Command Center */}
      <Route path="/admin" element={<AdminDashboardPage />} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  </>
);
