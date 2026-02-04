import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { routes } from './config/react-router'; 
import './index.css';
import type { AppRoute } from './config/react-router';
const renderRoutes = (allRoutes: AppRoute[]) => {
  return allRoutes.map((route, index) => {
    const { children, element, ...routeProps } = route;
    return (
      <Route 
        key={routeProps.path || index} 
        path={routeProps.path} 
        element={element}
      >
        {children ? renderRoutes(children) : null}
      </Route>
      
    );
  });
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {renderRoutes(routes)}
      </Routes>
    </BrowserRouter>
  </StrictMode>
);