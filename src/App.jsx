import React from 'react';
import Sidebar from './components/Sidebar';
import BentoGrid from './components/BentoGrid';
import OtherRepos from './components/OtherRepos';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content" style={{ flexDirection: 'column' }}>
        <BentoGrid />
        <OtherRepos />
      </main>
    </div>
  );
}

export default App;
