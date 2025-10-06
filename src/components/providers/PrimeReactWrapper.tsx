import React from 'react';
import { PrimeReactProvider } from 'primereact/api';

interface PrimeReactWrapperProps {
  children: React.ReactNode;
}

export const PrimeReactWrapper: React.FC<PrimeReactWrapperProps> = ({ children }) => {
  return (
    <PrimeReactProvider>
      {children}
    </PrimeReactProvider>
  );
};
