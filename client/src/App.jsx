import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import ScrollToTop from './components/ScrollToTop';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Results from './pages/Results';
import DeepDives from './pages/DeepDives';
import Report from './pages/Report';
import About from './pages/About';

function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Nav />
      <main style={{ flex: 1, width: '100%' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/deep-dives" element={<DeepDives />} />
          <Route path="/report/:id" element={<Report />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </AppProvider>
  );
}

export default App;
