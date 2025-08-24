import React, { useState } from 'react';
import { Guide } from '../types';

interface GuideRegistrationFormProps {
  onAddGuide: (newGuide: Guide) => void;
}

const GuideRegistrationForm: React.FC<GuideRegistrationFormProps> = ({ onAddGuide }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) {
      alert('Por favor, completa los campos de origen y destino.');
      return;
    }

    const newGuide: Guide = {
      id: `HE-${Date.now()}`, // Genera un ID único simple
      status: 'pendiente',
      origin,
      destination,
      lastUpdate: new Date().toISOString(),
    };

    onAddGuide(newGuide);

    // Limpiar el formulario
    setOrigin('');
    setDestination('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ gridColumn: '1 / -1', margin: 0 }}>Registrar Nueva Guía</h2>
      <input
        type="text"
        placeholder="Ciudad de Origen"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Ciudad de Destino"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        required
      />
      <button type="submit">Registrar Guía</button>
    </form>
  );
};

export default GuideRegistrationForm;