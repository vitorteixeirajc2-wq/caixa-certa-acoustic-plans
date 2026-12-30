import { useEffect, useState } from 'react';
import { BadgeCheck, CreditCard, Smartphone, Speaker, Zap } from 'lucide-react';
import hero from '@/assets/hero.asset.json';
import { Cta } from './shared';
function OfferDate() {
  const [date, setDate] = useState('');
  useEffect(() => {
    const update = () => setDate(new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="offer-date"><span className="live-dot" />Oferta válida até {date || 'hoje'}</div>;
}
export function Hero() {
  return <><OfferDate /><header className="brand"><Speaker size={25} strokeWidth={2.5} /><span>caixa<span className="text-primary">certa</span><span className="brand-dot">.</span></span></header><section className="hero section" aria-labelledby="main-title"><div className="section-inner">
    <p className="hero-eyebrow"><span />Para quem monta caixa de som em MDF</p>
    <h1 id="main-title">+2.000 projetos de caixas acústicas com <span>medidas prontas para montar.</span></h1>
    <p className="hero-lead">É só escolher o projeto, cortar e montar.<br className="hidden sm:block" /> Sem errar medida nem desperdiçar MDF.</p>
    <figure className="hero-figure"><img src={hero.url} width={1200} height={800} fetchPriority="high" alt="Caixas acústicas montadas em MDF sobre uma bancada de oficina" /><figcaption><BadgeCheck size={15} /> Medidas prontas. Lista de corte. Menos desperdício.</figcaption></figure>
    <Cta>Quero meus projetos prontos</Cta>
    <div className="trust-row"><span><CreditCard />Pagamento único</span><span><Zap />Acesso imediato</span><span><Smartphone />Funciona no celular</span></div>
  </div></section></>;
}
