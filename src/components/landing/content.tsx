import { FileText, Layers, Ruler, Scissors, Speaker } from 'lucide-react';
import project from '@/assets/project.asset.json';
import { Section, CheckList } from './shared';
const categories = ['Subwoofer automotivo', 'Subwoofer para casa', 'Torres de chão', 'Caixas de estante', 'Caixas PA para eventos', 'Line array para eventos', 'Monitores de palco', 'Caixa central', 'Satélites', 'Full range', 'Gabinetes de contrabaixo', 'Caixas portáteis', 'Bob e Trio', 'Cornetas'];
export function Pain() {
  return <Section title="Medida errada custa uma chapa inteira." eyebrow="Chega de desperdício" className="bg-secondary"><p className="section-copy">Erro no corte. MDF desperdiçado. Peças que não encaixam.<br />E, no fim, uma caixa que não bate o grave.</p></Section>;
}
export function Solution() {
  return <Section title="Você escolhe. As medidas já estão prontas." eyebrow="O que você recebe"><p className="section-copy">Um pacote digital em PDF com +2.000 projetos organizados em 14 categorias. Tudo o que você precisa antes de cortar.</p><div className="feature-grid">{[{ Icon: Ruler, title: 'Medidas externas e internas' }, { Icon: Layers, title: 'Volume da caixa' }, { Icon: Speaker, title: 'Medidas do duto' }, { Icon: Scissors, title: 'Lista de corte pronta' }].map(({ Icon, title }) => <div className="feature" key={title}><Icon size={24} /><span>{title}</span></div>)}</div></Section>;
}
export function Sample() {
  return <Section title="Veja um projeto por dentro." eyebrow="Do PDF para a sua bancada" className="bg-secondary"><p className="section-copy">Medidas em milímetros, desenho da frente e lista de peças. Um projeto por página, pronto para consultar.</p><figure className="project-sample"><img src={project.url} width={820} height={1160} loading="lazy" alt="Amostra do projeto 0001 com desenho, medidas e lista de corte" /></figure><p className="small-note">Amostra ilustrativa do padrão de apresentação dos projetos.</p></Section>;
}
export function Catalog() {
  return <Section title="Um projeto para cada tipo de caixa." eyebrow="14 categorias • +2.000 projetos"><p className="section-copy">Para o seu carro, a sua casa e os seus eventos.</p><div className="catalog-grid">{categories.map((name, index) => <article className="category" key={name}><span className="category-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{name}</h3><p>Quantidade a confirmar</p></div><FileText size={18} /></article>)}</div><p className="small-note">Categorias complementares e quantidades aguardam confirmação do catálogo.</p></Section>;
}
export function Testimonials() {
  return <Section title="Quem monta, sabe a diferença." eyebrow="Depoimentos" className="bg-secondary"><div className="testimonial-grid">{['01', '02', '03'].map(id => <article className="testimonial" key={id}><span className="quote-mark">“</span><p>Espaço reservado para um depoimento autorizado.</p><div className="testimonial-person"><span className="avatar">{id}</span><div><strong>Nome a confirmar</strong><small>Cidade a confirmar</small></div></div></article>)}</div></Section>;
}
export function Comparison() {
  return <Section title="Menos tentativa. Mais medida pronta." eyebrow="A diferença na prática"><div className="comparison-grid"><article className="compare-card"><h3>Montando do zero</h3><ul className="negative-list"><li>Medidas por tentativa</li><li>Erros no corte</li><li>Desperdício de MDF</li><li>Peças que não encaixam</li></ul></article><article className="compare-card positive"><h3>Com o Caixa Certa</h3><CheckList items={['Medidas prontas', 'Lista de corte organizada', 'Melhor aproveitamento do MDF', 'Projeto para consultar e montar']} /></article></div></Section>;
}
export function Audience() {
  return <Section title="É para você?" className="bg-secondary"><div className="comparison-grid"><article className="audience-card"><h3>É para quem</h3><CheckList items={['Monta caixas de som em MDF', 'Está começando e quer medidas prontas', 'Quer levar a lista para a madeireira']} /></article><article className="audience-card"><h3>Não é para quem</h3><ul className="negative-list"><li>Procura caixas físicas prontas</li><li>Não pretende cortar ou montar</li><li>Espera resultado sem conferir o projeto</li></ul></article></div></Section>;
}
