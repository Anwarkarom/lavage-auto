import React, { useState } from 'react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        carType: 'Citadine',
        service: 'Lavage Express',
        date: '',
        time: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Booking Details:', formData);
        alert(`Merci ${formData.name}! Votre réservation pour le ${formData.date} à ${formData.time} a été reçue.`);
        // Reset form or redirect
    };

    return (
        <section id="booking" className="booking">
            <h2>Réserver (Hjez Blastk)</h2>
            <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Nom Complet</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Entrez votre nom"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Téléphone</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="06..."
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="carType">Type de Voiture</label>
                    <select
                        id="carType"
                        name="carType"
                        value={formData.carType}
                        onChange={handleChange}
                    >
                        <option value="Citadine">Citadine</option>
                        <option value="Berline">Berline</option>
                        <option value="SUV">SUV / 4x4</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="service">Service</label>
                    <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                    >
                        <option value="Lavage Express">Lavage Express</option>
                        <option value="Lavage Intégral">Lavage Intégral</option>
                        <option value="Nettoyage Pro">Nettoyage Pro</option>
                    </select>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Date</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="time">Heure</label>
                        <input
                            type="time"
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="submit-btn">Confirmer la Réservation</button>
            </form>
        </section>
    );
};

export default BookingForm;
