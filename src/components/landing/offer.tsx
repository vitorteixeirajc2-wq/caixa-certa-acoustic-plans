import { ShieldCheck } from 'lucide-react';
import bonus from '@/assets/bonus.asset.json';
import { Section, CheckList, Cta } from './shared';
export const BONUS_TITLES = ['Calculadora de desconto de espessura do MDF', 'Planilha de custo por projeto', 'Guia de corte e aproveitamento de chapa', 'Guia de vedação e reforço', 'Checklist de montagem'] as const;
const descriptions = ['Ajuste as peças à espessura da sua chapa.', 'Organize o custo dos materiais de cada caixa.', 'Distribua os cortes e desperdice menos MDF.', 'Confira as juntas e os reforços da caixa.', 'Siga a ordem do trabalho, do corte ao teste.'];
export function Bonuses() {
  return <Section title="5 bônus para acompanhar a montagem." eyebrow="Inclusos no seu pacote" className="bg-secondary"><div className="bonus-grid">{BONUS_TITLES.map((title, index) => <article className="bonus-card" key={title}><div className="bonus-image"><img src={bonus.url} width={420} height={420} alt={`Material de apoio: ${title}`} loading="lazy" /><span>BÔNUS {String(index + 1).padStart(2, '0')}</span></div><div className="bonus-text"><h3>{title}</h3><p>{descriptions[index]}</p></div></article>)}</div></Section>;
}
export function Offer() {
  return <Section title="Tudo pronto para você começar." eyebrow="Seu pacote completo" className="offer-section"><div className="offer-card"><span className="offer-label">CAIXA CERTA · ACESSO COMPLETO</span><h3>+2.000 projetos de caixas acústicas</h3><p className="text-muted-foreground">Medidas prontas. Lista de corte. Menos desperdício.</p><CheckList items={['Pacote digital em PDF, em 14 categorias', 'Medidas externas e internas, volume e duto', 'Lista de corte pronta', ...BONUS_TITLES, 'Acesso imediato por e-mail']} /><div className="offer-price"><span>De <s>R$ 97,00</s> por</span><strong><small>R$</small> 19,90</strong><p>Pagamento único. Sem mensalidade.</p></div><Cta>Quero o pacote completo</Cta><div className="guarantee"><ShieldCheck size={38} /><div><strong>7 dias de garantia</strong><p>Se não for o que você esperava, peça o reembolso em até 7 dias e receba todo o valor de volta.</p></div></div></div></Section>;
}
