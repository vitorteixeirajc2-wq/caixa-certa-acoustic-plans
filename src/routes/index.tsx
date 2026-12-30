import { createFileRoute } from '@tanstack/react-router';
import { Hero } from '@/components/landing/hero';
import { Pain, Solution, Sample, Catalog, Testimonials, Comparison, Audience } from '@/components/landing/content';
import { Bonuses, Offer } from '@/components/landing/offer';
import { Checkout } from '@/components/landing/checkout';
import { Faq, Footer } from '@/components/landing/footer';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Caixa Certa — +2.000 Projetos de Caixas Acústicas' },
    { name: 'description', content: 'Projetos em PDF com medidas prontas, volume, duto e lista de corte. Escolha o projeto, corte e monte sem desperdiçar MDF.' },
    { property: 'og:title', content: 'Caixa Certa — Medidas prontas para montar' },
    { property: 'og:description', content: '+2.000 projetos de caixas acústicas em PDF, 14 categorias e 5 bônus.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
  errorComponent: () => <div className="section text-center"><h1>Não foi possível carregar a página.</h1><a href="/" className="cta-button">Tentar novamente</a></div>,
});
function Index() {
  return <main><Hero /><Pain /><Solution /><Sample /><Catalog /><Bonuses /><Testimonials /><Comparison /><Audience /><Offer /><Checkout /><Faq /><Footer /></main>;
}
