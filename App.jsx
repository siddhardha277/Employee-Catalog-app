import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AppCatalog from './pages/AppCatalog';
import AppDetail from './pages/AppDetail';
import Dashboard from './pages/Dashboard';
import RequestAccess from './pages/RequestAccess';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<AppCatalog />} />
            <Route path="/app/:id" element={<AppDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/request/:id" element={<RequestAccess />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;