import React from 'react';
import { Link } from 'react-router-dom';

// Página /live, criada em 19/12/2026.
//
// MOLDURA: esta página vende uma ferramenta de live commerce para loja que JÁ
// vende em live hoje, à mão, com caderno e print de Pix. Ela não vende "mais
// vendas", vende "parar de perder pedido que já estava pedido". A diferença
// importa porque a primeira é promessa que não se mede e a segunda é a conta
// que o lojista faz sozinho na calculadora desta página.
//
// POR QUE NÃO FOI FEITA DENTRO DE /luana
//
// A /luana que está no ar é funil de RECRUTAMENTO DE AFILIADO, não página de
// produto: todos os botões apontam para um WhatsApp que não é da Piloto, os
// depoimentos têm foto de banco de imagem com nome inventado, e há promessa de
// comissão por venda. Pendurar um produto real nesse funil contamina o produto.
// A decisão sobre corrigir ou despublicar a /luana está em aberto.
//
// TRÊS COISAS QUE ESTA PÁGINA NÃO TEM, de propósito:
// número de faturamento de cliente, depoimento, e qualquer verbo no futuro
// sobre ganho. O que ela tem é a conta do lojista com os números DELE e a lista
// do que a ferramenta não faz.
//
// ⚠️ O <Header /> da home NÃO é usado aqui: os itens dele são âncoras puras
// (#recursos, #clientes), que fora da home apontam para elemento inexistente.

const WPP =
  'https://wa.me/5548998589586?text=' +
  encodeURIComponent(
    'Olá! Vi a página de live commerce da Piloto e queria falar sobre a primeira live.',
  );

const PASSOS = [
  {
    n: '1',
    titulo: 'A cliente comenta',
    corpo:
      'Ela escreve "quero a 12 no M" no meio da live, como já faz hoje. Nada muda para quem assiste, e é isso que faz a ferramenta funcionar: ninguém precisa aprender nada.',
  },
  {
    n: '2',
    titulo: 'O sistema separa a peça',
    corpo:
      'O comentário vira item identificado, com tamanho, e a peça sai do estoque na hora, reservada por 20 minutos. Se a peça era única, a próxima pessoa já vê esgotado em vez de comprar o que não existe.',
  },
  {
    n: '3',
    titulo: 'O link chega no direct dela',
    corpo:
      'Ainda durante a live. O link abre um carrinho que continua enchendo a cada novo comentário dela, até ela fechar com Pix ou cartão. Confirmação, pagamento e envio saem depois pelo WhatsApp.',
  },
];

const PLANOS = [
  {
    nome: 'Essencial',
    preco: 497,
    destaque: false,
    itens: [
      'Comentário vira carrinho',
      'Link de pagamento no direct',
      'Até 4 lives por mês',
      '1 operador',
      'Relatório por live',
    ],
  },
  {
    nome: 'Pro',
    preco: 897,
    destaque: true,
    itens: [
      'Lives ilimitadas',
      'Reserva de estoque com peça única',
      'Funil completo de WhatsApp',
      'Recuperação de carrinho',
      'Painel ao vivo com fila de separação',
      '3 operadores',
    ],
  },
  {
    nome: 'Loja',
    preco: 1497,
    destaque: false,
    itens: [
      'Tudo do Pro',
      'Catálogo e site de pedido',
      'PDV e controle de estoque',
      'Multi-loja',
      'Entregas',
    ],
  },
];

const NAO_FAZ = [
  'Não traz gente nova para a sua live. Se hoje assistem 10 pessoas, amanhã continuam 10. O que muda é quantas das 10 viram pedido fechado.',
  'Não responde no seu lugar. A ferramenta separa a peça e manda o link; conversa de cliente continua sendo com gente.',
  'Não escolhe o que vender nem monta a vitrine. Grade, preço e peça são decisão da loja.',
  'Não funciona depois que a live acaba. A regra é do Instagram, não nossa: a mensagem automática no direct só sai enquanto a transmissão está no ar. Por isso todo o pós-venda sai pelo WhatsApp.',
];

const brl = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** A conta do lojista, com os números dele. Nada aqui é estimativa nossa. */
const Calculadora: React.FC = () => {
  const [plano, setPlano] = React.useState(1);
  const [lives, setLives] = React.useState(4);
  const [pedidos, setPedidos] = React.useState(25);
  const [ticket, setTicket] = React.useState(180);
  const [margem, setMargem] = React.useState(45);

  const mensal = PLANOS[plano].preco;
  const porPedido = (ticket * margem) / 100;
  const pedidosNecessarios = porPedido > 0 ? Math.ceil(mensal / porPedido) : 0;
  const porLive = lives > 0 ? pedidosNecessarios / lives : 0;
  const pedidosHoje = lives * pedidos;
  const percentual = pedidosHoje > 0 ? (pedidosNecessarios / pedidosHoje) * 100 : 0;

  const campo = (
    rotulo: string,
    valor: number,
    set: (v: number) => void,
    min: number,
    max: number,
    passo: number,
    sufixo?: string,
  ) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{rotulo}</span>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={passo}
          value={valor}
          onChange={(e) => set(Number(e.target.value))}
          className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#1f5fa8]"
        />
        <span className="w-24 shrink-0 text-right text-sm font-semibold tabular-nums text-[#1f5fa8]">
          {sufixo === 'R$' ? brl(valor) : `${valor}${sufixo ?? ''}`}
        </span>
      </div>
    </label>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <span className="mb-2 block text-sm font-medium text-gray-700">Plano</span>
          <div className="flex gap-2">
            {PLANOS.map((p, i) => (
              <button
                key={p.nome}
                type="button"
                onClick={() => setPlano(i)}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                  i === plano
                    ? 'border-[#1f5fa8] bg-[#1f5fa8] text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {p.nome}
              </button>
            ))}
          </div>
        </div>
        {campo('Lives por mês', lives, setLives, 1, 20, 1)}
        {campo('Pedidos por live hoje', pedidos, setPedidos, 0, 150, 5)}
        {campo('Ticket médio', ticket, setTicket, 50, 600, 10, 'R$')}
        {campo('Sua margem bruta', margem, setMargem, 15, 70, 1, '%')}
      </div>

      <div className="rounded-xl border border-[#1f5fa8]/20 bg-[#1f5fa8]/5 p-6">
        <p className="text-sm text-gray-600">
          O plano {PLANOS[plano].nome} custa <strong>{brl(mensal)}</strong> por mês. Com ticket de{' '}
          {brl(ticket)} e margem de {margem}%, cada pedido deixa{' '}
          <strong>{brl(porPedido)}</strong> no caixa.
        </p>

        <div className="my-6 border-y border-[#1f5fa8]/20 py-6">
          <p className="text-sm font-medium text-gray-600">O plano se paga com</p>
          <p className="text-5xl font-bold leading-tight text-[#1f5fa8]">
            {pedidosNecessarios}
          </p>
          <p className="text-sm font-medium text-gray-600">
            pedidos a mais por mês, ou{' '}
            <strong className="text-[#1f5fa8]">
              {porLive < 1 ? porLive.toFixed(1) : Math.ceil(porLive)}
            </strong>{' '}
            por live
          </p>
        </div>

        {pedidosHoje > 0 ? (
          <p className="text-sm text-gray-600">
            Você já faz <strong>{pedidosHoje}</strong> pedidos por mês nas lives. Os{' '}
            {pedidosNecessarios} de que a ferramenta precisa são{' '}
            <strong>{percentual.toFixed(0)}% a mais</strong> do que isso.
            {percentual <= 20 && (
              <>
                {' '}
                Numa live onde o comentário rola mais rápido do que alguém consegue anotar, esse é
                o tamanho do que já se perde hoje.
              </>
            )}
          </p>
        ) : (
          <p className="text-sm text-gray-600">
            Coloque quantos pedidos a live rende hoje para ver o quanto isso representa.
          </p>
        )}

        <p className="mt-6 text-xs leading-relaxed text-gray-500">
          A conta usa os números que você colocou, não os nossos. Ela não considera a mensagem de
          marketing no WhatsApp (convite de live disparado para a base), que é cobrada à parte
          porque a Meta cobra R$ 0,3217 por mensagem de marketing entregue. Confirmação de pedido,
          de pagamento e de envio estão inclusas no plano.
        </p>
      </div>
    </div>
  );
};

const Live: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center">
            <img src="/Prancheta4.png" alt="Piloto" className="h-8" />
          </Link>
          <a
            href={WPP}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#1f5fa8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#194d87]"
          >
            Falar no WhatsApp
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 py-16 lg:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#1f5fa8]">
            Live commerce no Instagram
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight lg:text-5xl">
            Sua live já vende. O caderno é que não dá conta.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            A cliente comenta o número da peça, o sistema separa, reserva no estoque e manda o link
            de pagamento no direct dela, ainda durante a transmissão. Ninguém anota nada, e nenhum
            comentário rola para fora da tela levando uma venda junto.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#1f5fa8] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#194d87]"
            >
              Quero a primeira live por nossa conta
            </a>
            <a href="#conta" className="text-sm font-semibold text-[#1f5fa8] hover:underline">
              Ver a conta primeiro
            </a>
          </div>
        </section>

        {/* Como funciona */}
        <section className="border-y border-gray-200 bg-gray-50">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-10 text-2xl font-bold">Como funciona, em três passos</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {PASSOS.map((p) => (
                <div key={p.n}>
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#1f5fa8] text-sm font-bold text-white">
                    {p.n}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{p.titulo}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{p.corpo}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* O problema, nomeado */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-4 text-2xl font-bold">O que a ferramenta conserta</h2>
          <p className="max-w-3xl text-gray-600">
            Não é conversão. É a venda que já foi pedida e não foi atendida. Numa live com cem
            pessoas assistindo e duzentos comentários, uma pessoa anotando código em caderno não dá
            conta: o comentário sobe, a cliente desiste, e a peça segue no estoque. Depois vêm as
            duas ou três horas de direct por direct, print de Pix por print de Pix, com uma parte
            do carrinho morrendo no meio do caminho.
          </p>
          <p className="mt-4 max-w-3xl text-gray-600">
            A Piloto não inventou esse jeito de vender, e não quer mudá-lo. Quer tirar o caderno.
          </p>
        </section>

        {/* Calculadora */}
        <section id="conta" className="border-y border-gray-200 bg-gray-50">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">A conta, com os seus números</h2>
            <p className="mb-10 max-w-3xl text-gray-600">
              Mexa nos controles com o que é verdade na sua loja. A resposta é quantos pedidos a
              mais a ferramenta precisa trazer para se pagar, e não há nenhum número nosso no meio
              do caminho.
            </p>
            <Calculadora />
          </div>
        </section>

        {/* Planos */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Planos</h2>
          <p className="mb-10 max-w-3xl text-gray-600">
            Implantação de R$ 1.200, uma vez, com carga do catálogo, conexão do Instagram, treino da
            equipe e duas lives acompanhadas ao vivo por nós. Sem comissão sobre a venda, sem
            fidelidade.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {PLANOS.map((p) => (
              <div
                key={p.nome}
                className={`rounded-xl border p-6 ${
                  p.destaque
                    ? 'border-[#1f5fa8] bg-[#1f5fa8]/5 shadow-sm'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {p.destaque && (
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#1f5fa8]">
                    O mais escolhido
                  </p>
                )}
                <h3 className="text-lg font-semibold">{p.nome}</h3>
                <p className="mb-5 mt-1">
                  <span className="text-3xl font-bold text-[#1f5fa8]">{brl(p.preco)}</span>
                  <span className="text-sm text-gray-500"> por mês</span>
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  {p.itens.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[#1f5fa8]">·</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* A oferta */}
        <section className="border-y border-gray-200 bg-[#1f5fa8]">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-4 text-2xl font-bold text-white">A primeira live é nossa</h2>
            <p className="mb-6 max-w-2xl leading-relaxed text-blue-50">
              A Piloto monta, acompanha a transmissão ao vivo do lado de cá e entrega o relatório do
              que entrou. Se não aparecer pedido que você não teria pego no caderno, você não paga
              nada e a gente vai embora. É a forma mais honesta de resolver essa conversa, porque
              payback de slide ninguém precisa acreditar.
            </p>
            <a
              href={WPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1f5fa8] transition-colors hover:bg-blue-50"
            >
              Marcar a primeira live no WhatsApp
            </a>
          </div>
        </section>

        {/* O que não faz */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-6 text-2xl font-bold">O que a ferramenta não faz</h2>
          <ul className="max-w-3xl space-y-4">
            {NAO_FAZ.map((t) => (
              <li key={t} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                <span className="mt-1 shrink-0 text-gray-300">▪</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Por dentro */}
        <section className="border-t border-gray-200 bg-gray-50">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">Por dentro</h2>
            <p className="mb-4 max-w-3xl text-gray-600">
              A ferramenta lê os comentários pela API oficial do Instagram e responde pelo direct
              pela mesma API, sem extensão de navegador e sem ninguém logado numa conta alheia. O
              pós-venda sai pela API oficial do WhatsApp, a mesma que a Piloto já opera em produção
              desde 17 de dezembro, com áudio, botões, imagem e passagem para atendente humano.
            </p>
            <p className="max-w-3xl text-gray-600">
              O estoque e o checkout são os mesmos módulos que a Piloto já roda para PDV e catálogo,
              não uma segunda base paralela. Peça reservada na live é peça que sumiu do balcão
              também.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200">
        <div className="container mx-auto px-4 py-8 text-sm text-gray-500">
          <p>
            Live commerce é um produto da{' '}
            <Link to="/" className="text-[#1f5fa8] hover:underline">
              Piloto
            </Link>
            . Florianópolis, Santa Catarina. CNPJ 59.537.121/0001-10.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Live;
