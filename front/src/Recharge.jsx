import React, { useState } from 'react';

export default function Recharge({ user, onClose, onRecharge }) {
  const [carteNum, setCarteNum] = useState("");
  const [montant, setMontant] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onRecharge(carteNum, Number(montant));
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Recharger mon compte</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Choisir une carte</label>
            <select value={carteNum} onChange={(e) => setCarteNum(e.target.value)} required>
              <option value="" disabled>Sélectionner une carte</option>
              {user.wallet.cards.map(card => (
                <option key={card.numcards} value={card.numcards}>
                  {card.type.toUpperCase()} (**** {card.numcards.slice(-4)})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Montant à ajouter</label>
            <input type="number" value={montant} onChange={(e) => setMontant(e.target.value)} required />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
            <button type="submit" className="btn btn-primary">Valider la recharge</button>
          </div>
        </form>
      </div>
    </div>
  );
}