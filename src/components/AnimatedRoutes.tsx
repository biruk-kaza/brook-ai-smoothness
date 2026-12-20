import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { PageTransition } from './PageTransition';
import { useAuth } from '@/contexts/AuthContext';

import Index from "@/pages/Index";

// Everything except the home page loads on demand, so first paint ships far less JavaScript
// (the admin screen alone is ~50 KB that most visitors never need).
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/ServiceDetail"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const Testimonials = lazy(() => import("@/pages/Testimonials"));
const Contact = lazy(() => import("@/pages/Contact"));
const Admin = lazy(() => import("@/pages/Admin"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const SignIn = lazy(() => import("@/pages/SignIn"));
const SignUp = lazy(() => import("@/pages/SignUp"));
const ForgotPassword = lazy(() => import("@/pages/ForgotPassword"));
const ResetPassword = lazy(() => import("@/pages/ResetPassword"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));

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

    return (
        <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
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
        </Suspense>
    );
};
