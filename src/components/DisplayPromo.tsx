import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';

// Chamada para o Display Piloto, que tem landing própria em display.piloto.life.
//
// Fica logo depois de "O que já está no app" porque é o módulo QR Code com página
// de venda própria: quem se interessa pelo display vai para lá, onde estão os
// exemplos, os modelos do Google e o WhatsApp. Aqui só o essencial.
//
// As cores são as da landing do Display (azul #1F5FA8, destaque #FFC84A), e não
// os azuis do Tailwind do resto da home, para a passagem de uma página para a
// outra parecer o mesmo lugar.
//
// A imagem é um WebP só, com fundo transparente: os displays de acrílico 9×14 da
// Piloto e da Toca da Onça, os mesmos da landing.

const DISPLAY_URL = 'https://display.piloto.life';

const PONTOS = ['Sem app para baixar', 'Troca o link quando quiser', 'Conta cada leitura'];

const DisplayPromo = () => {
  return (
    <section id="display" className="bg-[#1F5FA8] text-white">
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="max-w-6xl mx-auto grid items-center gap-10 lg:gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-100 mb-5">
              Novo no app · Display Piloto
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight mb-5">
              Avaliações no piloto <span className="text-[#FFC84A]">automático.</span>
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed mb-6 max-w-xl">
              Display de mesa e balcão com QR Code e NFC. O cliente aproxima o
              celular e cai direto na avaliação do Google, no cardápio, no pedido
              ou no WhatsApp. Mudou o destino, você troca no app sem reimprimir.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm font-semibold text-blue-50">
              {PONTOS.map((ponto) => (
                <li key={ponto} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFC84A] flex-shrink-0" aria-hidden="true" />
                  {ponto}
                </li>
              ))}
            </ul>
            <a
              href={DISPLAY_URL}
              className="inline-flex items-center gap-2 bg-white text-[#16304D] hover:bg-blue-50 px-7 py-3.5 rounded-full font-bold transition-colors"
            >
              Conhecer o Display
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>

          <motion.a
            href={DISPLAY_URL}
            aria-label="Ver os modelos do Display Piloto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="block"
          >
            <img
              src="/images/display/displays-avaliacao.webp"
              alt="Displays de acrílico da Piloto e da Toca da Onça com QR Code para avaliação no Google"
              width={1120}
              height={797}
              loading="lazy"
              decoding="async"
              className="w-full h-auto max-w-xl mx-auto"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default DisplayPromo;
