import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Wholesale from './components/Wholesale';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Wholesale />
      </main>
      <Footer />
    </div>
  );
}

export default App;
