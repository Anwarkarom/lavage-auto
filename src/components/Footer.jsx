import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Lavage Express Agadir</h3>
                    <p>Votre voiture mérite le meilleur soin.</p>
                </div>
                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>📍 123 ben khaldoun, Agadir</p>
                    <p>📞 06 70 93 35 90</p>
                    <p>📧 contact@lavageagadir.ma</p>
                </div>
                <div className="footer-section">
                    <h4>Horaires</h4>
                    <p>Lundi - Dimanche</p>
                    <p>09:00 - 20:00</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2023 Lavage Express Agadir. Tous droits réservés.</p>
            </div>
        </footer>
    );
};

export default Footer;
