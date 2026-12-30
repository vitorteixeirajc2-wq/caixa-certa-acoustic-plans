import { Speaker } from 'lucide-react';
import { Section, Cta } from './shared';
const questions = [
  ['Como eu recebo o pacote?', 'Assim que o pagamento é aprovado, você recebe um e-mail com acesso imediato aos arquivos para baixar.'],
  ['É um curso em vídeo?', 'Não. É um pacote digital de projetos em PDF, com guias, planilha e calculadora. Você abre o projeto, vê as medidas e monta.'],
  ['Serve para quem está começando?', 'Sim. Consulte o checklist e a ordem de montagem. Se você nunca trabalhou com MDF, comece por uma caixa pequena de estante.'],
  ['Posso imprimir os projetos?', 'Sim. Os projetos são em PDF e podem ser impressos para consultar na sua bancada.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia. Solicite o reembolso dentro desse prazo e receba todo o valor de volta.'],
] as const;
export function Faq() {
  return <Section title="Perguntas frequentes." eyebrow="Tire suas dúvidas" className="bg-secondary"><div className="faq">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></Section>;
}
export function Footer() {
  return <><section className="section final-cta"><div className="section-inner"><h2>Escolha o projeto.<br /><span className="text-primary">Corte e monte.</span></h2><p className="section-copy">Medidas prontas, lista de corte, sem desperdiçar MDF.</p><Cta>Quero meus projetos prontos</Cta></div></section><footer><div className="brand"><Speaker size={23} /><span>caixa<span className="text-primary">certa</span>.</span></div><p>Caixa Certa — +2.000 Projetos de Caixas Acústicas com Medidas Prontas</p><p className="support-placeholder">E-mail de suporte: a confirmar</p><small>Produto digital. Nenhuma caixa física será enviada.</small></footer><div className="mobile-sticky"><Cta>Quero acesso aos projetos</Cta></div></>;
}
