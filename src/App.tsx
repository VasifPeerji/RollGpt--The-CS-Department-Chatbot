import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Programs from '@/pages/Programs';
import Contact from '@/pages/Contact';
import Events from '@/pages/Events';
import Chatbot from '@/components/Chatbot';
import Gallery from '@/pages/Gallery';
import AIAssistant from '@/pages/AIAssistant';
import ProgramDetails from './pages/ProgramDetails';
import Admin from './pages/Admin';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <div className="min-h-screen bg-background">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:id" element={<ProgramDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <Chatbot />
          <Toaster />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App