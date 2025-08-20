import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './components/AuthProvider';
import { AdManager } from './components/AdManager';
import AuthGuard from './components/AuthGuard';

const Timeline = lazy(() => import('./pages/Timeline'));
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const DigestView = lazy(() => import('./pages/DigestView'));
const Login = lazy(() => import('./pages/Login'));
const Profile = lazy(() => import('./pages/Profile'));
const PricingPlans = lazy(() => import('./components/PricingPlans'));
const Privacy = lazy(() => import('./pages/Privacy'));
const HydrogenFutureComingSoon = lazy(() => import('./pages/HydrogenFutureComingSoon'));
const Layout = lazy(() => import('./components/Layout'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-electric"></div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AuthProvider>
          <AdManager>
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Timeline />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/technical/future" element={<HydrogenFutureComingSoon />} />
                  <Route path="/category/:category" element={<CategoryPage />} />
                  <Route path="/category/:category/:subcategory" element={<CategoryPage />} />
                  <Route path="/digest/:id" element={<DigestView />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/pricing" element={<PricingPlans />} />
                  <Route
                    path="/profile"
                    element={
                      <AuthGuard>
                        <Profile />
                      </AuthGuard>
                    }
                  />
                </Routes>
              </Suspense>
              </Layout>
          </AdManager>
        </AuthProvider>
      </Router>
    </HelmetProvider>
  );
}

export default App;