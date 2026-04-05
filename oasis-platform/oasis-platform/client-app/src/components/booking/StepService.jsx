import React from 'react';
import { ServiceCard } from './ServiceCard';

const mockServices = [
  { id: 's1', name: 'Signature Swedish Massage', duration: 60, price: 95 },
  { id: 's2', name: 'Deep Tissue Recovery', duration: 90, price: 135 },
  { id: 's3', name: 'Botanical Hydrofacial', duration: 60, price: 110 },
  { id: 's4', name: 'Hot Stone Therapy', duration: 75, price: 125 }
];

export const StepService = ({ selectedServiceId, onSelectService }) => {
  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', color: 'var(--color-sage-dark)' }}>Choose Your Service</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '1rem'
      }}>
        {mockServices.map((service) => (
          <ServiceCard
            key={service.id}
            id={service.id}
            name={service.name}
            duration={service.duration}
            price={service.price}
            selected={selectedServiceId === service.id}
            onSelect={onSelectService}
          />
        ))}
      </div>
    </div>
  );
};
