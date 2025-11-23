import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
