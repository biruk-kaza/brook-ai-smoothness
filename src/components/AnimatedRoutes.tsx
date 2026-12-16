import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageTransition } from './PageTransition';
import { useAuth } from '@/contexts/AuthContext';

import Index from "@/pages/Index";
import About from "@/pages/About";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import Pricing from "@/pages/Pricing";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
    const { session, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return null;
    }

    if (session) {
        console.log("Session detected, redirecting from public route:", location.pathname);
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export const AnimatedRoutes = () => {
    const location = useLocation();

    // Progressive enhancement: use View Transitions API if supported and motion is allowed
    useEffect(() => {
        const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
        if (typeof doc.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            // Subtle progressive crossfade marker without blocking React Router
            document.documentElement.dataset.routePath = location.pathname;
        }
    }, [location.pathname]);

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                {/* Public Routes restricted for authenticated users */}
                <Route path="/sign-in" element={<PageTransition><PublicRoute><SignIn /></PublicRoute></PageTransition>} />
                <Route path="/sign-up" element={<PageTransition><PublicRoute><SignUp /></PublicRoute></PageTransition>} />
                <Route path="/forgot-password" element={<PageTransition><PublicRoute><ForgotPassword /></PublicRoute></PageTransition>} />
                <Route path="/reset-password" element={<PageTransition><ResetPassword /></PageTransition>} />

                {/* Public Marketing Routes */}
                <Route path="/" element={<PageTransition><Index /></PageTransition>} />
                <Route path="/about" element={<PageTransition><About /></PageTransition>} />
                <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
                <Route path="/services/:serviceId" element={<PageTransition><ServiceDetail /></PageTransition>} />
                <Route path="/pricing" element={<PageTransition><Pricing /></PageTransition>} />
                <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                <Route path="/privacy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />

                {/* Admin Route */}
                <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />

                {/* Catch-all */}
                <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
            </Routes>
        </AnimatePresence>
    );
};
