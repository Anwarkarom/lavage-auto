import React from 'react';
// import styles from '../index.css'; // Global styles are imported in App.jsx

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Lavage Express Agadir</h1>
      </div>
      <nav className="navbar">
        <ul>
          <li><a href="#home">Accueil</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#pricing">Tarifs</a></li>
          <li><a href="#booking">Réservation</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
