import React from 'react';
import { Link } from 'react-router-dom';

import {
  FaixaPreco,
  MedidoDuracao,
  MedidoExibicao,
  MedidoFunil,
  MockupConversa,
  MockupStories,
} from './visuais';

// Página /live, criada em 19/12/2026 e reescrita no mesmo dia.
//
// MOLDURA: a loja fica ao vivo o dia inteiro, e por isso aparece sem depender
// de alguém estar lá. Quem pergunta é atendido pela IA no WhatsApp, que
// responde, reserva a peça e leva até o pagamento. A grade da transmissão se
// monta com o estoque da loja, do preferido que puxa audiência ao encalhado
// que precisa sair.
//
// ⛔ O QUE ESTA PÁGINA NÃO PODE VOLTAR A DIZER
//
// A primeira versão era "Sua live já vende, o caderno é que não dá conta": o
// produto era o comentário da live virando pedido, e o alvo era só quem já faz
// live grande. Duas coisas estavam erradas nisso.
//
// 1. Ler comentário de live automaticamente depende de Acesso Avançado da
//    Meta, que NÃO está concedido. Era promessa indexada sem lastro. O que
//    está ligado e provado em venda real (17/12/2026, com áudio, botões,
//    imagem e portão de atendente humano) é a resposta no WhatsApp. A página
//    fala disso, e a lista "o que a ferramenta não faz" assume o resto.
//
//    ⛔ E a lista NÃO pode acusar concorrente de gambiarra por fazer isso. Até
//    19/12/2026 o `NAO_FAZ[0]` dizia "quem promete está rodando navegador
//    logado na sua conta". É falso: a LiveCart publica os limites do fluxo
//    dela (uma resposta privada por comentário, 7 dias em post e reel, na live
//    só enquanto está no ar, comentário oculto fora), e esses quatro limites
//    são os da resposta privada da API OFICIAL. Com navegador logado eles não
//    existiriam. Era afirmação falsa sobre terceiro em página comercial no ar.
//    De tabela, isso prova que o Acesso Avançado SAI, então vale pedir.
//    Bench completo em `~/piloto-live/BENCH-CONCORRENTES-LIVE.md`.
// 2. Escala de live só conversa com quem já faz live grande. A loja que ainda
//    não faz lê aquilo e conclui que o produto não é para ela. O argumento que
//    alcança as duas é estar visível sem estar presente.
//
// ⚠️ "24 horas" aqui é entrega de SERVIÇO, não propriedade automática. A
// transmissão mais longa que a gente mediu foi de 7h22m39s em 19/12/2026, e
// quando a chave do Instagram cai ela só volta com chave nova gerada no
// aplicativo. Por isso manter no ar está no plano e aparece na lista do que a
// ferramenta não faz, em vez de virar número bonito no hero.
//
// ⚠️ Esse número é PISO, não recorde fechado: a transmissão ainda estava de pé
// quando foi medida (processo 470118, socket ESTAB para a Meta, 3.537 kbit/s,
// 11,7 GB enviados). Por isso o texto diz "passou de 7 horas" e não um valor
// cravado. Para atualizar, medir de novo DEPOIS que a transmissão cair. E
// processo vivo não prova transmissão: o que prova é o contador do socket
// andando, `ss -tnip` duas vezes com intervalo.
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
    'Olá! Vi a página de live commerce da Piloto e quero a promoção de R$ 100 até 31/12.',
  );

// ⚠️ PROMOÇÃO COM DATA. Em 01/01/2027 esta oferta está VENCIDA e a página passa
// a prometer o que não entrega. O prazo está num só lugar (PROMO.fim) de
// propósito, e a página inteira lê daqui. Para encerrar, trocar PROMO.ativa
// para false: o banner, o selo do nav e a seção somem juntos, e a seção de
// oferta volta a ser a primeira live por nossa conta.
//
// ⛔ "Resultado" PRECISA ser medível, senão a garantia vira discussão. A
// definição publicada é pedido que entra FORA do horário em que a loja atende,
// que é a mesma régua que a oferta anterior já usava e sai do registro do
// WhatsApp e do pedido, não da impressão de ninguém.
const PROMO = {
  ativa: true,
  fim: '31 de dezembro de 2026',
  preco: 100,
  chamada: 'R$ 100 pelo primeiro mês, para qualquer loja que fechar até 31/12',
  regras: [
    'R$ 100 pelo primeiro mês inteiro do plano Pro, cobrados uma vez.',
    'A implantação de R$ 1.200 não é cobrada em quem fechar dentro do prazo.',
    'Vale para qualquer loja, de qualquer tamanho, em qualquer cidade.',
    'Depois do primeiro mês, segue no preço do plano, e cancela quando quiser. Não há fidelidade e não há multa.',
    'Se em 30 dias não entrar nenhum pedido fora do horário em que a sua loja atende, a Piloto devolve os R$ 100. Sem discussão e sem formulário.',
  ],
};

const PASSOS = [
  {
    n: '1',
    titulo: 'A transmissão não para',
    corpo:
      'A grade roda com o que você escolheu do seu estoque, cada peça com número na tela. Enquanto está no ar, o seu perfil aparece na frente da barra de stories de quem te segue. Não é alcance comprado, é posição.',
  },
  {
    n: '2',
    titulo: 'Quem vê, pergunta, e a IA responde',
    corpo:
      'O caminho para o WhatsApp está na transmissão e na bio. A pessoa manda o número da peça e recebe resposta na hora: preço, tamanho, se tem, quanto sai a entrega. Às duas da manhã também.',
  },
  {
    n: '3',
    titulo: 'A peça fica reservada e o pagamento sai',
    corpo:
      'A IA segura a peça no estoque, manda o link de Pix ou cartão e confirma o pedido. Quando a pergunta sai do catálogo, ela para e chama você, com a conversa inteira do lado para você não começar do zero.',
  },
];

const PLANOS = [
  {
    nome: 'Essencial',
    preco: 497,
    destaque: false,
    itens: [
      'Até 4 transmissões por mês',
      'Atendimento por IA no WhatsApp',
      'Link de pagamento na conversa',
      '1 operador',
      'Relatório por transmissão',
    ],
  },
  {
    nome: 'Pro',
    preco: 897,
    destaque: true,
    itens: [
      'Transmissão contínua, mantida por nós',
      'Grade montada com o seu estoque',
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
  'Não lê o comentário da transmissão automaticamente. Isso depende do Acesso Avançado da Meta, que a Piloto ainda não tem, e enquanto não tiver a gente não finge que tem. Quem já conseguiu essa permissão responde o comentário por dentro da API, com os limites que a Meta impõe. Aqui a venda acontece no WhatsApp, e o caminho até ele fica na transmissão e na bio.',
  'Não é um botão. A chave de transmissão do Instagram cai, e quando cai só volta com chave nova gerada no aplicativo. A mais longa que a gente mediu passou de 7 horas seguidas, e ainda estava no ar na hora da medição. Manter no ar é serviço que está no plano, não um interruptor que você liga e esquece.',
  'Não compra audiência. A posição na barra de stories mostra a transmissão para quem já te segue, o dia inteiro, e isso é bastante. Mas quem não te segue continua sem te ver, e nenhuma ferramenta conserta isso sozinha.',
  'Não inventa resposta. Preço, tamanho, disponibilidade e entrega a IA resolve, porque está no catálogo. Pergunta que sai dali ela não chuta: para e chama você, com a conversa inteira do lado.',
  'Não escolhe o que vender. Quais peças entram na grade, por quanto e por quanto tempo cada uma fica no ar é decisão da loja. A ferramenta executa.',
];

const brl = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** A conta do lojista, com os números dele. Nada aqui é estimativa nossa. */
const Calculadora: React.FC = () => {
  const [plano, setPlano] = React.useState(1);
  const [pedidosHoje, setPedidosHoje] = React.useState(100);
  const [ticket, setTicket] = React.useState(180);
  const [margem, setMargem] = React.useState(45);

  const mensal = PLANOS[plano].preco;
  const porPedido = (ticket * margem) / 100;
  const pedidosNecessarios = porPedido > 0 ? Math.ceil(mensal / porPedido) : 0;
  const porSemana = pedidosNecessarios / 4.3;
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
        {campo('Pedidos por mês hoje', pedidosHoje, setPedidosHoje, 0, 600, 10)}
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
              {porSemana < 1 ? porSemana.toFixed(1) : Math.ceil(porSemana)}
            </strong>{' '}
            por semana
          </p>
        </div>

        {pedidosHoje > 0 ? (
          <p className="text-sm text-gray-600">
            A sua loja já faz <strong>{pedidosHoje}</strong> pedidos por mês. Os{' '}
            {pedidosNecessarios} de que a ferramenta precisa são{' '}
            <strong>{percentual.toFixed(0)}% a mais</strong> do que isso.
            {percentual <= 20 && (
              <>
                {' '}
                Esse é mais ou menos o tamanho do que cabe nas horas em que a loja hoje está
                fechada.
              </>
            )}
          </p>
        ) : (
          <p className="text-sm text-gray-600">
            Coloque quantos pedidos a loja faz hoje para ver o quanto isso representa.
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
      {PROMO.ativa && (
        <a
          href="#promocao"
          className="block bg-[#1f5fa8] text-center text-sm font-semibold text-white transition-colors hover:bg-[#194d87]"
        >
          <span className="container mx-auto block px-4 py-2.5">
            {PROMO.chamada}. <span className="underline underline-offset-2">Ver as regras</span>
          </span>
        </a>
      )}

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
            Live 24 horas no Instagram
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight lg:text-5xl">
            A sua loja fica ao vivo o dia inteiro. Você não precisa estar lá.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Quem está ao vivo aparece na frente da barra de stories de quem te segue. Às duas da
            manhã alguém vê a peça, pergunta o preço, e a resposta sai na hora pelo WhatsApp, com a
            peça reservada e o link de pagamento. A grade da transmissão se monta com o seu estoque,
            do preferido que puxa audiência ao encalhado que precisa sair.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#1f5fa8] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#194d87]"
            >
              {PROMO.ativa ? `Começar por ${brl(PROMO.preco)}` : 'Quero a primeira live por nossa conta'}
            </a>
            <a href="#conta" className="text-sm font-semibold text-[#1f5fa8] hover:underline">
              Ver a conta primeiro
            </a>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_auto]">
            <MockupStories />
            <div className="flex min-w-0 gap-3">
              <figure className="w-36 sm:w-44">
                <img
                  src="/images/live/grade-problema.webp"
                  alt="Tela da transmissão com o texto: às 2h da manhã a loja está fechada"
                  width={540}
                  height={920}
                  loading="eager"
                  className="rounded-lg border border-gray-200 shadow-sm"
                />
              </figure>
              <figure className="w-36 sm:w-44">
                <img
                  src="/images/live/grade-solucao.webp"
                  alt="Tela da transmissão com o texto: ao vivo o dia inteiro"
                  width={540}
                  height={920}
                  loading="eager"
                  className="rounded-lg border border-gray-200 shadow-sm"
                />
              </figure>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Quadros reais da grade de uma transmissão contínua. A grade da sua loja entra no lugar
            destes, com as suas peças e o número de cada uma na tela.
          </p>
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
            Não é alcance, é janela. Estar visível e estar disponível são duas contas diferentes, e
            a maioria das lojas resolve a primeira e perde na segunda. Você posta, aparece, alguém
            manda mensagem. Só que a mensagem chega às 22h40 e a resposta sai às 9h do dia seguinte.
            Nesse intervalo a pessoa comprou em outro lugar, ou simplesmente passou a vontade.
          </p>
          <p className="mt-4 max-w-3xl text-gray-600">
            Isso não é falta de interesse do cliente, e também não se resolve contratando alguém
            para dormir perto do celular. Se a transmissão fica no ar o tempo todo e quem pergunta é
            atendido na hora, as horas em que a loja está fechada param de ser horas mortas.
          </p>
          <p className="mt-4 max-w-3xl text-gray-600">
            A segunda coisa é a arara. Peça parada há quatro meses não vende porque ninguém a vê,
            não porque ninguém a quer: ela não aparece no feed, não entra em campanha e não vale
            foto nova. Numa transmissão contínua isso inverte, porque a grade tem espaço para o
            preferido que puxa a audiência e para o encalhado que precisa sair, pelo mesmo esforço.
          </p>
        </section>

        {/* O que foi medido */}
        <section id="medido" className="border-y border-gray-200 bg-gray-50">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">O que foi medido</h2>
            <p className="mb-10 max-w-3xl text-gray-600">
              Os números abaixo saem de uma conta de varejo local que a Piloto opera, com pouco mais
              de mil seguidores, lidos no Instagram em 19 de dezembro de 2026. Não é moda, e o
              resultado da sua loja vai ser outro. Estão aqui porque são o que existe de medido, com
              a parte boa e a parte ruim na mesma tela.
            </p>
            <div className="grid gap-10 lg:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="mb-5 text-base font-semibold">Quanta gente viu</h3>
                <MedidoExibicao />
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="mb-5 text-base font-semibold">Quanto virou conversa</h3>
                <MedidoFunil />
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="mb-5 text-base font-semibold">Quanto tempo ficou no ar</h3>
                <MedidoDuracao />
              </div>
            </div>
          </div>
        </section>

        {/* A conversa */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold">A parte que fecha a venda</h2>
              <p className="mb-4 text-gray-600">
                A transmissão traz a pessoa até a porta, e aí ela pergunta. Se a resposta sai no dia
                seguinte, a vontade já passou. O atendimento responde na hora: preço, tamanho, se
                tem, quanto sai a entrega, e já segura a peça no estoque enquanto a conversa anda.
              </p>
              <p className="mb-4 text-gray-600">
                Quando a pergunta sai do catálogo, a IA para e chama você, com a conversa inteira do
                lado para você não começar do zero. Ela não chuta.
              </p>
              <p className="text-sm text-gray-500">
                Esse atendimento roda pela API oficial do WhatsApp e está em produção desde 17 de
                dezembro de 2026, com áudio, botões, imagem e passagem para atendente humano.
              </p>
            </div>
            <MockupConversa />
          </div>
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
          <p className="mb-4 max-w-3xl text-gray-600">
            Implantação de R$ 1.200, uma vez, com carga do catálogo, conexão do Instagram, treino da
            equipe e duas lives acompanhadas ao vivo por nós. Sem comissão sobre a venda, sem
            fidelidade.
          </p>
          {PROMO.ativa && (
            <p className="mb-10 max-w-3xl rounded-lg border border-[#1f5fa8]/30 bg-[#1f5fa8]/5 px-4 py-3 text-sm text-gray-700">
              <b>Até {PROMO.fim}</b> estes preços não valem para o primeiro mês: quem fechar dentro
              do prazo paga {brl(PROMO.preco)} pelo mês inteiro do Pro, sem implantação.{' '}
              <a href="#promocao" className="font-semibold text-[#1f5fa8] hover:underline">
                Ver as regras da promoção
              </a>
              .
            </p>
          )}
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

        {/* Onde a categoria não chega */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">O que ninguém mais está vendendo</h2>
          <p className="mb-2 max-w-3xl text-gray-600">
            Live commerce no Brasil já tem fornecedor, e eles fazem bem uma coisa: capturar o pedido
            enquanto a live acontece. O que nenhum deles vende é a live que não acaba. Para todos,
            a transmissão é um evento com hora marcada, e fora dessa hora a loja volta a ser um
            perfil parado como qualquer outro.
          </p>
          <p className="mb-2 max-w-3xl text-gray-600">
            A diferença não é de funcionalidade, é de posição. A loja que transmite das 20h às 21h
            disputa a barra de stories com todo mundo nas outras 23 horas. A que fica no ar ocupa a
            frente da fila o dia inteiro, inclusive na madrugada, que é quando a concorrência some.
          </p>
          <FaixaPreco />
        </section>

        {/* A oferta */}
        <section id="promocao" className="border-y border-gray-200 bg-[#1f5fa8]">
          <div className="container mx-auto px-4 py-16">
            {PROMO.ativa ? (
              <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Até {PROMO.fim}
                  </p>
                  <h2 className="text-2xl font-bold text-white lg:text-3xl">
                    O primeiro mês por {brl(PROMO.preco)}, e o dinheiro de volta se não funcionar.
                  </h2>
                  <p className="mt-5 max-w-xl leading-relaxed text-blue-50">
                    A Piloto monta a grade com o seu estoque, põe a transmissão no ar, liga o
                    atendimento no seu WhatsApp e acompanha do lado de cá. Se em 30 dias não entrar
                    nenhum pedido fora do horário em que a sua loja atende, a gente devolve os{' '}
                    {brl(PROMO.preco)}.
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-blue-50">
                    É uma oferta de fim de ano, e ela existe porque payback de slide ninguém precisa
                    acreditar. Um mês rodando na sua loja resolve a conversa melhor do que qualquer
                    argumento desta página.
                  </p>
                  <a
                    href={WPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1f5fa8] transition-colors hover:bg-blue-50"
                  >
                    Garantir por {brl(PROMO.preco)} no WhatsApp
                  </a>
                </div>
                <div className="rounded-xl bg-white/10 p-6">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
                    As regras, inteiras
                  </h3>
                  <ul className="space-y-3">
                    {PROMO.regras.map((r) => (
                      <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-blue-50">
                        <span className="mt-1 shrink-0 text-white/50">·</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-white/20 pt-4 text-xs leading-relaxed text-blue-100">
                    Não há letra miúda além desta lista. Se alguma regra aqui não estiver clara
                    antes de você fechar, pergunte no WhatsApp e ela entra nesta página.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <h2 className="mb-4 text-2xl font-bold text-white">A primeira live é nossa</h2>
                <p className="mb-6 max-w-2xl leading-relaxed text-blue-50">
                  A Piloto monta a grade com o seu estoque, põe no ar, acompanha do lado de cá e
                  entrega o relatório do que entrou. Se não aparecer pedido fora do horário em que a
                  sua loja atende, você não paga nada e a gente vai embora.
                </p>
                <a
                  href={WPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1f5fa8] transition-colors hover:bg-blue-50"
                >
                  Marcar a primeira live no WhatsApp
                </a>
              </>
            )}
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
              A transmissão vai ao ar pelo caminho oficial de live do Instagram, com a grade montada
              a partir do seu catálogo. O atendimento sai pela API oficial do WhatsApp, a mesma que
              a Piloto já opera em produção desde 17 de dezembro, com áudio, botões, imagem e
              passagem para atendente humano. Nada aqui depende de extensão de navegador nem de
              alguém logado numa conta alheia, e é por isso que a lista acima diz o que diz.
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
