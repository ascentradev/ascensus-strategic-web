import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import './styles/tokens.css';
import './styles/inicio.css';
import './styles/servicios.css';
import './styles/quienes-somos.css';

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <div id="scroll-progress"></div>
      <div className="hero-line"></div>
      <div className="scroll-dot" id="scrollDot"></div>
      <Nav />
      <Outlet />
      <Footer />
      <ContactModal />
    </>
  );
}
