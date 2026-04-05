import React from 'react';
import { BookingStepper } from './components/booking/BookingStepper';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      padding: '4rem 1rem' 
    }}>
      <h1 style={{ marginBottom: '2rem', color: 'var(--color-sage-dark)' }}>Pretty Molecular Massage & Wellness</h1>
      <BookingStepper />
    </div>
  );
}

export default App;
