import { lazy, Suspense } from 'react';
import SEOHead from '../components/SEOHead';
import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import Subjects from '../components/Subjects';
import ToolShowcase from '../components/ToolShowcase';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

// Lazy-load Testimonials to keep Firebase out of the initial JS bundle
const Testimonials = lazy(() => import('../components/Testimonials'));

export default function Landing() {
    return (
        <>
            <SEOHead
                title="FirstPrinciple Tutoring — Math, Physics & CS Tutoring in Winnipeg and Online"
                description="1-on-1 Math, Physics and Computer Science tutoring in Winnipeg and online across Canada, for Manitoba high school (Pre-Calculus, Physics 30S/40S) and university. First-principles approach. $30–$45/hr CAD. Free consultation."
                canonical="https://www.firstprincipleslearningg.com/"
            />
            <Hero />
            <Philosophy />
            <Subjects />
            <ToolShowcase />
            <HowItWorks />
            <Suspense fallback={<div style={{ height: 200 }} />}>
                <Testimonials />
            </Suspense>
            <Pricing />
            <FinalCTA />
            <Footer />
        </>
    );
}
