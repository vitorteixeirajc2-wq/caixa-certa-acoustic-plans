import type { ComponentProps, ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
export interface SectionProps extends ComponentProps<'section'> { eyebrow?: string; title: string; children: ReactNode }
export function Section({ eyebrow, title, children, className, ...props }: SectionProps) {
  return <section className={cn('section', className)} {...props}><div className="section-inner">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{children}</div></section>;
}
export interface CtaProps extends ComponentProps<'a'> { children?: ReactNode }
export function Cta({ children = 'Quero os projetos', className, ...props }: CtaProps) {
  return <a href="#checkout" className={cn('cta-button', className)} {...props}>{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}
export interface CheckListProps { items: readonly string[]; className?: string }
export function CheckList({ items, className }: CheckListProps) {
  return <ul className={cn('check-list', className)}>{items.map(item => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}
