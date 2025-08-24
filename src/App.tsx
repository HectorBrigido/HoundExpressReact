import { useState, useMemo, useEffect } from 'react';
import Footer from './components/Footer.tsx';
import GuideRegistrationForm from './components/GuideRegistrationForm.tsx';
import StatusOverview from './components/StatusOverview.tsx';
import GuideList from './components/GuideList.tsx';
import Header from './components/Header.tsx';
import { Guide, GuideStatus, HistoryEntry } from './types';

// Datos de ejemplo para empezar
const initialGuides: Guide[] = [
  { id: 'HE-123456789', status: 'entregado', origin: 'Bogotá', destination: 'Medellín', lastUpdate: '2023-10-26' },
  { id: 'HE-987654321', status: 'en-transito', origin: 'Cali', destination: 'Barranquilla', lastUpdate: '2023-10-27' },
  { id: 'HE-112233445', status: 'pendiente', origin: 'Cartagena', destination: 'Bucaramanga', lastUpdate: '2023-10-28' },
];

function App() {
  // Estado para la lista de guías, ahora tipado con la interfaz 'Guide'.
  const [guides, setGuides] = useState<Guide[]>(initialGuides);
  // Estado para el historial de eventos.
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // 'useEffect' se ejecuta cada vez que el estado 'guides' cambia.
  // Ideal para efectos secundarios como llamadas a API o logging.
  useEffect(() => {
    console.log('El estado de guías ha cambiado:', guides);
  }, [guides]);

  // Función para agregar una nueva guía. Se pasa al formulario.
  const handleAddGuide = (newGuide: Guide) => {
    // Verificamos que no exista una guía con el mismo ID (insensible a mayúsculas/minúsculas).
    if (guides.some(guide => guide.id.toLowerCase() === newGuide.id.toLowerCase())) {
      alert(`Error: La guía con el ID "${newGuide.id}" ya existe.`);
      return;
    }
    setGuides(prevGuides => [newGuide, ...prevGuides]);
    // Agregamos un evento al historial.
    addHistoryEntry(newGuide.id, `Guía registrada. Origen: ${newGuide.origin}, Destino: ${newGuide.destination}`);
  };

  // Función para actualizar el estado de una guía. Se pasa a la lista.
  const handleUpdateStatus = (guideId: string, newStatus: GuideStatus) => {
    setGuides(prevGuides =>
      prevGuides.map(guide =>
        guide.id === guideId ? { ...guide, status: newStatus, lastUpdate: new Date().toISOString() } : guide
      )
    );
    addHistoryEntry(guideId, `Estado actualizado a: ${newStatus}`);
  };

  // Función para consultar el historial (actualmente solo lo muestra en consola).
  const handleViewHistory = (guideId: string) => {
    const guideHistory = history.filter(entry => entry.guideId === guideId);
    console.log(`Historial para la guía ${guideId}:`, guideHistory);
    alert(`Historial para la guía ${guideId} (ver consola para detalles).`);
  };

  // Helper para añadir una entrada al historial.
  const addHistoryEntry = (guideId: string, event: string) => {
    const newEntry: HistoryEntry = { guideId, event, timestamp: new Date().toISOString() };
    setHistory(prevHistory => [...prevHistory, newEntry]);
  };

  // Calculamos las estadísticas. 'useMemo' optimiza el rendimiento
  // para que estos cálculos solo se rehagan si la lista de guías cambia.
  const stats = useMemo(() => {
    const inTransit = guides.filter(g => g.status === 'en-transito').length;
    const delivered = guides.filter(g => g.status === 'entregado').length;
    return { total: guides.length, inTransit, delivered };
  }, [guides]);

  return (
    <>
      <Header />
      <main className="container">
        <GuideRegistrationForm onAddGuide={handleAddGuide} />
        <StatusOverview 
          totalGuides={stats.total}
          inTransitGuides={stats.inTransit}
          deliveredGuides={stats.delivered}
        />
        <GuideList guides={guides} onUpdateStatus={handleUpdateStatus} onViewHistory={handleViewHistory} />
      </main>
      <Footer />
    </>
  )
}

export default App;
