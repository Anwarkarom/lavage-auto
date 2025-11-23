import React from 'react';

const servicesData = [
    {
        id: 1,
        title: 'Lavage Express',
        description: 'Lavage à l\'eau + séchage rapide. Idéal pour un coup de propre.',
        icon: '🚿'
    },
    {
        id: 2,
        title: 'Lavage Intégral',
        description: 'Lavage extérieur + nettoyage intérieur complet (aspirateur, vitres).',
        icon: '✨'
    },
    {
        id: 3,
        title: 'Nettoyage Pro',
        description: 'Intégral + Polissage, lustrage et traitement des sièges.',
        icon: '💎'
    }
];

const Services = () => {
    return (
        <section id="services" className="services">
            <h2>Nos Services</h2>
            <div className="services-grid">
                {servicesData.map((service) => (
                    <div key={service.id} className="service-card">
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
