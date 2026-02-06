import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import BridgePage from './components/BridgePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        {/* 
          Route for specific models:
          example.com/#/mariana
          example.com/#/tifannya 
        */}
        <Route path="/:modelId" element={<BridgePage />} />

        {/* Default route: Redirect to a default model or showing a 404 (handled in BridgePage) */}
        {/* For this example, if they land on root, we redirect to Mariana as default */}
        <Route path="/" element={<Navigate to="/mariana" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
