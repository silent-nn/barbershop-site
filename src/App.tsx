import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Barbers from './components/Barbers';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-stone-200">
      <Header />
      <main>
        <Hero />
        <Pricing />
        <Barbers />
        <Gallery />
        <Reviews />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
