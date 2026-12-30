import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';

// Chamada para a vitrine de leads grátis, que tem landing própria em
// leads.piloto.life (container `piloto-leads` no 188, atrás do Traefik).
//
// Fica depois do DisplayPromo e NÃO repete o azul sólido dele: duas seções
// cheias de #1F5FA8 em sequência leem como uma só. Aqui o fundo é o
// gray-900/transparente da home, com o azul só na borda e o destaque em
// #FFC84A, que é o amarelo que o Display já usa. Mesma família, seção
// distinta.
//
// ⚠️ A cópia desta seção é limitada pelo que o dado sustenta, e os números
// abaixo são medidos, não arredondados para cima:
//
// - 1.148.036 é a contagem de estabelecimentos com situação cadastral ativa e
//   data_inicio_atividade entre 2026-07-01 e 2026-09-13 na base do CNPJ.
// - 13/09/2026 é o max(data_inicio_atividade) da base inteira, por isso a
//   seção diz "último trimestre coberto pela base" e nunca "esta semana".
// - NÃO citar Google Maps aqui. A fila de enriquecimento está em 0,28%
//   (2.831 de 1.022.457), então a fonte honesta é só a Receita Federal.
// - NÃO prometer telefone de WhatsApp. O cadastro da Receita só tem fixo de
//   dez dígitos, conferido em amostra de 12.879 números, nenhum com onze.
//
// Mexer nesses números sem remedir a base torna a home mentirosa num ponto em
// que a landing diz a verdade, que é pior do que não ter a seção.

const LEADS_URL = 'https://leads.piloto.life';

const PONTOS = [
  'Sem cartão e sem assinatura',
  'Planilha na hora, em CSV',
  'O seu lead não vai para o concorrente',
];

const LeadsPromo = () => {
  return (
    <section id="leads" className="relative">
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="max-w-5xl mx-auto rounded-3xl border border-[#1F5FA8]/60 bg-[#0B1B2E]/80 p-8 sm:p-12 backdrop-blur-sm">
          <span className="inline-block rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-100 mb-5">
            De graça · Leads Piloto
          </span>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight mb-5">
            Seus próximos 1.000 clientes{' '}
            <span className="text-[#FFC84A]">estão aqui.</span>
          </h2>

          <p className="text-lg text-blue-100 leading-relaxed mb-6 max-w-2xl">
            Busca aberta na base pública do CNPJ. Filtre empresas ativas abertas
            no último trimestre coberto pela base por estado e por ramo, informe
            o CNPJ da sua empresa e leve até 1.000 contatos. Os 100 primeiros
            saem na hora, em planilha.
          </p>

          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            <div className="rounded-xl bg-white/5 px-4 py-3">
              <div className="text-2xl font-extrabold text-white">1.148.036</div>
              <div className="text-xs text-blue-200 leading-snug">
                empresas ativas abertas entre julho e setembro de 2026
              </div>
            </div>
            <div className="rounded-xl bg-white/5 px-4 py-3">
              <div className="text-2xl font-extrabold text-white">1.000</div>
              <div className="text-xs text-blue-200 leading-snug">
                leads por CNPJ, sem pagar nada
              </div>
            </div>
            <div className="rounded-xl bg-white/5 px-4 py-3">
              <div className="text-2xl font-extrabold text-[#FFC84A]">0%</div>
              <div className="text-xs text-blue-200 leading-snug">
                chance de o seu lead ir para outra empresa
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm font-semibold text-blue-50">
            {PONTOS.map((ponto) => (
              <li key={ponto} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#FFC84A] flex-shrink-0" aria-hidden="true" />
                {ponto}
              </li>
            ))}
          </ul>

          <motion.a
            href={LEADS_URL}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-[#FFC84A] text-[#16304D] hover:bg-[#ffd369] px-7 py-3.5 rounded-full font-bold transition-colors"
          >
            Buscar meus leads
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </motion.a>

          <p className="mt-5 text-xs text-blue-300/80 max-w-2xl leading-relaxed">
            Dado público do Cadastro Nacional da Pessoa Jurídica, da Receita
            Federal. Cada lead traz CNPJ, razão social, nome fantasia, ramo,
            endereço e e-mail quando existe. Telefone de celular não existe
            nesse cadastro, e a gente prefere avisar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadsPromo;
