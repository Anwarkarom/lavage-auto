import React from 'react';

const Pricing = () => {
    return (
        <section id="pricing" className="pricing">
            <h2>Tarifs (Atmina)</h2>
            <div className="pricing-table-container">
                <table className="pricing-table">
                    <thead>
                        <tr>
                            <th>Service</th>
                            <th>Citadine</th>
                            <th>Berline</th>
                            <th>SUV / 4x4</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Lavage Express</td>
                            <td>40 Dh</td>
                            <td>50 Dh</td>
                            <td>60 Dh</td>
                        </tr>
                        <tr>
                            <td>Lavage Intégral</td>
                            <td>80 Dh</td>
                            <td>100 Dh</td>
                            <td>120 Dh</td>
                        </tr>
                        <tr>
                            <td>Nettoyage Pro</td>
                            <td>250 Dh</td>
                            <td>300 Dh</td>
                            <td>350 Dh</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Pricing;
