import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import EnrolmentStatus from './pages/EnrolmentStatus';

export default function App() {
  return (
    <div className="app-container">
      {/* 3. Call the component */}
      <EnrolmentStatus />
    </div>
  );
}
