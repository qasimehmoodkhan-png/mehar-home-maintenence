import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import StatsStrip from "./components/StatsStrip";
import BookingForm from "./components/BookingForm";
import Reviews from "./components/Reviews";
import WhyUs from "./components/WhyUs";
import Footer from "./components/Footer";
import FloatingWidget from "./components/FloatingWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body text-stone-text">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <StatsStrip />
        <BookingForm />
        <Reviews />
        <WhyUs />
      </main>
      <Footer />
      <FloatingWidget />
    </div>
  );
}
