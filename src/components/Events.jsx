import React, { useState, useEffect } from 'react';
import { Container, Row, Alert } from 'react-bootstrap';
import Event from './Event';
import eventsData from '../events.json'; // Import des données JSON [cite: 109]

const Events = () => {
  const [events, setEvents] = useState(eventsData);
  const [showWelcome, setShowWelcome] = useState(false);
  const [bookingAlert, setBookingAlert] = useState(false);

  // Cycle de vie : Message de bienvenue après montage [cite: 129, 133]
  useEffect(() => {
    console.log("Composant Events monté");
    const timer = setTimeout(() => {
      setShowWelcome(true);
      // Disparition après 3 secondes [cite: 133]
      setTimeout(() => setShowWelcome(false), 3000);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Fonction pour réserver un événement [cite: 112, 118]
  const buy = (selectedEvent) => {
    if (selectedEvent.nbTickets > 0) {
      const updatedEvents = events.map(e => {
        if (e.name === selectedEvent.name) {
          return {
            ...e,
            nbTickets: e.nbTickets - 1, // Diminuer billets [cite: 114]
            nbParticipants: e.nbParticipants + 1 // Incrémenter participants [cite: 113]
          };
        }
        return e;
      });
      
      setEvents(updatedEvents);
      setBookingAlert(true);
      
      // Alerte disparaît après 2 secondes [cite: 121]
      setTimeout(() => setBookingAlert(false), 2000);
    }
  };

  return (
    <Container className="mt-4">
      {/* Message de Bienvenue [cite: 130] */}
      {showWelcome && (
        <Alert variant="success">Hey welcome to Esprit Events</Alert>
      )}

      {/* Message de confirmation de réservation [cite: 115, 120] */}
      {bookingAlert && (
        <Alert variant="info">You have booked an event</Alert>
      )}

      <Row>
        {events.map((event, index) => (
          <Event key={index} event={event} onBuy={buy} />
        ))}
      </Row>
    </Container>
  );
};

export default Events;