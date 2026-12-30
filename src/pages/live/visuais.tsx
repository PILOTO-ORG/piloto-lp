// Gráficos e mockups da /live.
//
// ⛔ TUDO AQUI É DADO MEDIDO OU MOCKUP DECLARADO. Não entra número de
// faturamento de cliente, não entra depoimento, não entra verbo no futuro sobre
// ganho. É a mesma regra do index.tsx, e é o que separa esta página da /luana.
//
// ⛔ A conta de referência NÃO se nomeia. É varejo local, não é moda, e o
// próprio bloco diz isso, para o lojista de moda não extrapolar. Medido em
// 19/12/2026 no Instagram Insights da conta, 1.023 seguidores na data.
//
// ⚠️ Os gráficos são SVG inline de propósito: a página não carrega biblioteca
// de gráfico, não faz requisição externa e não quebra com bloqueador.
//
// ⚠️ O mockup de conversa é EXEMPLO e está escrito "exemplo" na tela. Não é
// print de conversa de cliente, e não pode virar um: a conversa real tem dado
// pessoal de quem comprou.

import React from 'react';

const AZUL = '#1f5fa8';

/** Rótulo e barra, o formato que os três gráficos reaproveitam. */
const Barra: React.FC<{
  rotulo: string;
  nota?: string;
  valor: string;
  largura: number;
  cor: string;
}> = ({ rotulo, nota, valor, largura, cor }) => (
  <div>
    <div className="mb-1 flex items-baseline justify-between gap-3">
      <span className="text-sm text-gray-700">
        {rotulo}
        {nota && <span className="ml-1 text-xs text-gray-400">{nota}</span>}
      </span>
      <span className="shrink-0 text-sm font-bold tabular-nums" style={{ color: cor }}>
        {valor}
      </span>
    </div>
    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className="h-full rounded-full transition-[width] duration-700"
        style={{ width: `${largura}%`, background: cor }}
      />
    </div>
  </div>
);

/** Quanto a transmissão longa mudou a exibição, na mesma conta. */
export const MedidoExibicao: React.FC = () => (
  <div className="space-y-5">
    <Barra
      rotulo="6 lives de cerca de 1 hora"
      nota="um fim de semana"
      valor="986"
      largura={4.1}
      cor="#9aa8b6"
    />
    <Barra
      rotulo="23 transmissões longas, de 4 h e 8 h"
      nota="cinco dias"
      valor="23.840"
      largura={100}
      cor={AZUL}
    />
    <p className="text-sm leading-relaxed text-gray-600">
      Exibições, na mesma conta, com os mesmos produtos e sem anúncio no meio. A transmissão longa
      multiplicou por <b>24</b> o número de pessoas que viram a loja. É disso que se trata: posição
      na barra de stories o dia inteiro, não alcance comprado.
    </p>
  </div>
);

const FUNIL = [
  { rotulo: 'Viram a transmissão', valor: 23840, largura: 100 },
  { rotulo: 'Curtiram', valor: 214, largura: 34 },
  { rotulo: 'Comentaram', valor: 10, largura: 12 },
  { rotulo: 'Passaram a seguir', valor: 2, largura: 6 },
];

/** O contrapeso honesto: exibição não vira conversa sozinha. */
export const MedidoFunil: React.FC = () => (
  <div className="space-y-5">
    <div className="space-y-3">
      {/* ⚠️ O número fica FORA da barra. Dentro ele sumia: a barra de
          "Comentaram" tem 12% de largura e o `overflow-hidden` da trilha cortava
          o "10" pela metade, justo nas duas linhas que são o argumento deste
          gráfico. Medido em produção em 19/12/2026. */}
      {FUNIL.map((f, i) => (
        <div key={f.rotulo} className="flex items-center gap-3">
          <span className="w-36 shrink-0 text-sm leading-tight text-gray-700 sm:w-44">
            {f.rotulo}
          </span>
          <div className="h-8 min-w-0 flex-1 overflow-hidden rounded bg-gray-100">
            <div
              className="h-full rounded"
              style={{ width: `${f.largura}%`, background: `rgba(31,95,168,${1 - i * 0.2})` }}
            />
          </div>
          <span className="w-16 shrink-0 text-right text-sm font-bold tabular-nums text-[#1f5fa8]">
            {f.valor.toLocaleString('pt-BR')}
          </span>
        </div>
      ))}
    </div>
    <p className="text-sm leading-relaxed text-gray-600">
      Este é o gráfico que ninguém põe em página de vendas, e é o mais importante dos três.{' '}
      <b>Exibição não vira conversa sozinha.</b> Vinte e três mil pessoas viram, dez comentaram,
      duas passaram a seguir. Quem olha só o número grande acha que vendeu, e não vendeu.
    </p>
    <p className="text-sm leading-relaxed text-gray-600">
      Por isso o produto não termina na transmissão. O caminho para o WhatsApp fica na tela e na
      bio, e quem chama é respondido na hora, inclusive de madrugada. A transmissão traz a pessoa
      até a porta. A conversa é que vende.
    </p>
  </div>
);

/** O que "contínua" quer dizer hoje, com o número medido no socket. */
export const MedidoDuracao: React.FC = () => (
  <div className="space-y-5">
    <Barra rotulo="Live comum de loja" nota="uma hora" valor="1h00" largura={13.6} cor="#9aa8b6" />
    <Barra
      rotulo="Maior bloco contínuo que a Piloto mediu"
      nota="19/12/2026"
      valor="7h22m39s"
      largura={100}
      cor={AZUL}
    />
    <p className="text-sm leading-relaxed text-gray-600">
      Sete horas e vinte e dois minutos sem ninguém na frente da câmera, medidos no contador do
      socket enviando para a Meta, a 3.537 kbit/s. <b>E esse número é piso, não recorde</b>: a
      transmissão ainda estava no ar na hora em que foi medida. Quando a chave do Instagram cai, ela
      volta com chave nova, e manter no ar é serviço que está no plano.
    </p>
  </div>
);

const CONCORRENTES = [
  { nome: 'Mais barato da categoria', preco: 39, x: 0 },
  { nome: 'Faixa do meio', preco: 197, x: 28 },
  { nome: 'Mais caro da categoria', preco: 597, x: 100 },
];

/** A faixa de preço medida da categoria, com a promoção marcada em cima. */
export const FaixaPreco: React.FC = () => (
  <div>
    {/* ⚠️ `px-8` porque o rótulo do extremo direito fica em `left:100%` com
        `-translate-x-1/2`, então metade dele cai FORA da barra. Sem a folga, ele
        estourava a largura da página no celular. */}
    <div className="px-8">
    <div className="relative mb-2 mt-10 h-2 rounded-full bg-gradient-to-r from-gray-200 to-gray-300">
      {CONCORRENTES.map((c) => (
        <div key={c.nome} className="absolute -top-1 h-4 w-0.5 bg-gray-400" style={{ left: `${c.x}%` }}>
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold tabular-nums text-gray-500">
            R$ {c.preco}
          </span>
        </div>
      ))}
      <div className="absolute -top-2 h-6 w-1 rounded bg-[#1f5fa8]" style={{ left: '13%' }}>
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1f5fa8] px-2 py-0.5 text-xs font-bold text-white">
          R$ 100
        </span>
      </div>
    </div>
    </div>
    <p className="mt-6 text-sm leading-relaxed text-gray-600">
      Sete fornecedores de live commerce medidos em 19 de dezembro de 2026, pelo preço que cada um
      publica. A categoria vai de R$ 39 a R$ 597 por mês, e{' '}
      <b>nenhum dos sete vende transmissão contínua</b>: todos tratam a live como evento com hora
      para começar e para acabar. A promoção põe o mês inteiro em R$ 100.
    </p>
  </div>
);

/** A barra de stories, que é o argumento inteiro em uma imagem. */
//
// ⚠️ `min-w-0` nos dois níveis não é enfeite. A fila de avatares é feita de
// `shrink-0`, então ela tem largura mínima de 336 px. Como este bloco é item de
// grid, e item de grid nasce com `min-width:auto`, essa largura mínima EMPURRA
// a trilha inteira: medido em 19/12/2026, a página passava a rolar de lado no
// celular (390 px de viewport contra 425 px de documento). O `overflow-hidden`
// sozinho não resolve, porque ele corta o que transborda mas não impede o
// elemento de crescer.
export const MockupStories: React.FC = () => (
  <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    <div className="flex min-w-0 items-end gap-3 overflow-hidden">
      <div className="shrink-0 text-center">
        <div className="relative rounded-full bg-gradient-to-tr from-[#1f5fa8] to-[#5aa0ea] p-[3px]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-gray-800 text-xs font-bold text-white">
            sua loja
          </div>
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-[#e1306c] px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-white">
            ao vivo
          </span>
        </div>
        <p className="mt-2.5 text-[11px] font-semibold text-gray-900">sua loja</p>
      </div>
      {['concorrente', 'amiga', 'primo', 'marca'].map((n) => (
        <div key={n} className="shrink-0 text-center opacity-50">
          <div className="rounded-full bg-gray-200 p-[3px]">
            <div className="h-14 w-14 rounded-full border-2 border-white bg-gray-300" />
          </div>
          <p className="mt-2 text-[11px] text-gray-500">{n}</p>
        </div>
      ))}
    </div>
    <p className="mt-5 text-sm leading-relaxed text-gray-600">
      Quem está ao vivo vai para a frente da fila, antes de todo mundo que postou story. Enquanto a
      transmissão estiver no ar, é essa a posição da sua loja no aplicativo de quem já te segue.
      Não se compra esse lugar, se ocupa.
    </p>
  </div>
);

const CONVERSA = [
  { de: 'cliente', hora: '02h14', texto: 'oi, quanto é a peça 14?' },
  {
    de: 'loja',
    hora: '02h14',
    texto:
      'Oi! A peça 14 é o vestido midi canelado, R$ 189,90. Tenho P, M e G. Qual tamanho você usa?',
  },
  { de: 'cliente', hora: '02h15', texto: 'M. tem na cor areia?' },
  {
    de: 'loja',
    hora: '02h15',
    texto:
      'Tem M na areia, é a última. Já separei para você e seguro por 30 minutos. Entrega em Brusque sai R$ 12 e chega amanhã. Fecho o pedido?',
  },
  { de: 'cliente', hora: '02h16', texto: 'fecha' },
  { de: 'loja', hora: '02h16', texto: 'Pronto. Pix de R$ 201,90 no link abaixo, vence em 1 hora.' },
];

/** Exemplo do atendimento. Declarado como exemplo na própria tela. */
export const MockupConversa: React.FC = () => (
  <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-[#e9e3dc] p-4 shadow-sm">
    <div className="mb-3 flex items-center justify-between">
      <span className="text-xs font-semibold text-gray-600">WhatsApp da loja</span>
      <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-500">
        exemplo
      </span>
    </div>
    <div className="space-y-2">
      {CONVERSA.map((m, i) => (
        <div key={i} className={`flex ${m.de === 'loja' ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-snug shadow-sm ${
              m.de === 'loja' ? 'bg-[#dcf8c6] text-gray-800' : 'bg-white text-gray-800'
            }`}
          >
            {m.texto}
            <span className="ml-2 align-bottom text-[10px] text-gray-400">{m.hora}</span>
          </div>
        </div>
      ))}
    </div>
    <p className="mt-3 text-center text-[11px] leading-snug text-gray-500">
      Duas e quatorze da manhã. A loja está fechada, o dono está dormindo, e a peça saiu.
    </p>
  </div>
);
