import React, { useState } from 'react';
import { Card, Button, Col } from 'react-bootstrap';

const Event = ({ event, onBuy }) => {
  // État local pour le bouton Like/Dislike
  const [isLiked, setIsLiked] = useState(event.like);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  // Chemin direct vers le dossier public/images
  const imagePath = event.nbTickets === 0 
    ? "/images/sold_out.png" 
    : `/images/${event.img}`;

  return (
    <Col sm={12} md={6} lg={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img 
          variant="top" 
          src={imagePath} 
          style={{ height: '200px', objectFit: 'cover' }}
          // Si l'image n'existe toujours pas, on affiche un placeholder
          onError={(e) => { e.target.src = "https://via.placeholder.com/300x200?text=Image+Introuvable"; }}
        />
        <Card.Body>
          <Card.Title>{event.name}</Card.Title>
          <Card.Text>
            <strong>Prix:</strong> {event.price} DT <br />
            <strong>Tickets restants:</strong> {event.nbTickets} <br />
            <strong>Participants:</strong> {event.nbParticipants}
          </Card.Text>
          
          <div className="d-flex gap-2">
            <Button 
              variant={isLiked ? "info" : "outline-info"} 
              onClick={handleLike}
              className="w-50"
            >
              {isLiked ? "Dislike" : "Like"}
            </Button>

            <Button 
              variant="primary" 
              onClick={() => onBuy(event)}
              disabled={event.nbTickets === 0}
              className="w-50"
            >
              {event.nbTickets === 0 ? "Sold Out" : "Book event"}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Event;