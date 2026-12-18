import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Hero } from '../components/home/Hero';
import { MenuCards } from '../components/home/MenuCards';
import { Kitchen } from '../components/home/Kitchen';
import { Story } from '../components/home/Story';
import { OrderRewards } from '../components/home/OrderRewards';
import { Visit } from '../components/home/Visit';
import { scrollToSection } from '../lib/scroll';

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  // Arriving from another page with a section to land on.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const t = window.setTimeout(() => {
      scrollToSection(target);
      navigate('.', { replace: true, state: null });
    }, 60);
    return () => window.clearTimeout(t);
  }, [location.state, navigate]);

  return (
    <>
      <Hero />
      <MenuCards />
      <Kitchen />
      <Story />
      <OrderRewards />
      <Visit />
    </>
  );
}
