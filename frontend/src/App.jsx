import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Query from './pages/Query';
import MeetingDetail from './pages/MeetingDetail';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/query" element={<Query />} />
          <Route path="/meeting/:id" element={<MeetingDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
