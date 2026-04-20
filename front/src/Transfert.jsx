import React, { useState } from 'react';

export default function Transfert({ user, onClose, onTransfert }) {
  const [beneficiaireId, setBeneficiaireId] = useState("");
  const [montant, setMontant] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onTransfert(beneficiaireId, Number(montant));
  };

  return (
    <div className="modal-overlay">
      <section className="transfer-section">
        <div className="section-header">
          <h2>Effectuer un transfert</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="transfer-form">
          <div className="form-group">
            <label>Bénéficiaire</label>
            <select value={beneficiaireId} onChange={(e) => setBeneficiaireId(e.target.value)} required>
              <option value="" disabled>Choisir un bénéficiaire</option>
              {user.wallet.beneficiaries.map(ben => (
                <option key={ben.id} value={ben.id}>{ben.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Montant (MAD)</label>
            <input type="number" value={montant} onChange={(e) => setMontant(e.target.value)} required />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
            <button type="submit" className="btn btn-primary">Transférer</button>
          </div>
        </form>
      </section>
    </div>
  );
}