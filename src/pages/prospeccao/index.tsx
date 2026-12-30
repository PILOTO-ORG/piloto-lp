import React from 'react';
import { Link } from 'react-router-dom';
import Funil from './Funil';
import Exemplo from './Exemplo';

// Subcategoria /prospeccao, criada em 30/12/2026.
//
// O QUE ESTA PÁGINA EXISTE PARA RESOLVER. A Piloto opera, desde 28/12/2026, uma
// cadeia que descobre empresa em base pública, acha o site, acha o formulário de
// contato e escreve nele. Isso estava no app (`/app/canais-abertos`, cinco abas)
// e não estava em lugar nenhum do site: quem perguntava "o que vocês vendem?"
// não tinha o que ler. `leads.piloto.life` é outra oferta (1.000 leads de graça),
// e `piloto.life/leads` não existia como rota, devolvia HTTP 200 com tela em
// branco.
//
// ⚠️ OS NÚMEROS SÃO MEDIDOS E TÊM DATA. Saíram de `demo.contato_dominios`,
// `demo.contato_formulario`, `demo.contato_envio` e `demo.contato_resposta` em
// 30/12/2026. Quem atualizar a página atualiza a data junto; número de dois dias
// atrás apresentado como de hoje é mentira com cara de prova.
//
// ⛔⛔⛔ "CONVERSA INICIADA" É `veredito = 'enviado'`, E SÓ ISSO. A primeira
// versão desta página, publicada e corrigida no mesmo dia, dizia 82.946
// conversas iniciadas: esse era o total de LINHAS em `demo.contato_envio`, que
// soma tentativa recusada, barrada e caída. Medido às 20h06 de 30/12/2026:
// 84.636 linhas no total e 39.377 com entrega confirmada, ou seja o número
// publicado inflava 2,1x justamente a métrica que o cliente vai usar para
// decidir. Contar linha de fila como conversa é o erro mais fácil de cometer
// aqui, porque a fila cresce sozinha e o painel fica bonito. A consulta certa
// leva `WHERE veredito = 'enviado'`, sempre.
//
// ⛔ O QUE ESTA PÁGINA NÃO PODE TER, e é de propósito:
//
// 1. Taxa de conversão prometida. A medição honesta é 218 retornos de 206
//    empresas em 39.626 entregas de uma janela de DOIS dias (0,52% de empresas
//    que responderam), e dela 34 foram respostas escritas por gente. A
//    hipótese de trabalho é ~1%, mas hipótese não vai para página pública.
//    Enquanto a janela não maturar, a página vende VOLUME e MECANISMO, não
//    percentual.
// 2. Promessa de faturamento, de número de reuniões ou de retorno sobre gasto.
// 3. Parecer jurídico. A seção de LGPD descreve o que o sistema FAZ (canal
//    público, identidade declarada, uma submissão por empresa, recusa honrada
//    para sempre), não decreta que isso é legal. Quem decreta é advogado.

// ⚠️ UMA MEDIÇÃO SÓ PARA A PÁGINA INTEIRA, com hora. Os três números do herói, o
// gráfico do funil e a nota de honestidade saem do MESMO instante. Misturar
// instantes aqui produz contradição visível: às 20h06 havia 99.160 portas e
// 39.377 entregas, às 20h32 havia 99.877 e 39.626, e um herói com o número das
// 20h06 ao lado de um funil das 20h32 é a página se desmentindo sozinha.
const MEDIDO_EM = '30 de dezembro de 2026, 17h32';

const NUMEROS = [
  { valor: '926.805', rotulo: 'empresas com domínio mapeado a partir de base pública' },
  { valor: '99.877', rotulo: 'canais de contato verificados, formulário por formulário' },
  { valor: '39.626', rotulo: 'conversas iniciadas, sem custo de disparo por mensagem' },
];

const DEGRAUS = [
  {
    n: '01',
    titulo: 'Base pública',
    corpo:
      'Começa na Receita Federal: CNPJ, atividade, porte e município. O recorte é seu, não nosso. Um nicho estreito e bem descrito vale mais do que o país inteiro.',
  },
  {
    n: '02',
    titulo: 'Domínio',
    corpo:
      'A base pública não traz o site. O sistema descobre o domínio de cada empresa e descarta o que não é dela, porque e-mail de provedor gratuito não prova endereço de empresa nenhuma.',
  },
  {
    n: '03',
    titulo: 'O site responde?',
    corpo:
      'Sonda de HTTP em cada domínio. Site fora do ar, domínio estacionado e página de hospedagem saem aqui, antes de custar qualquer outra coisa.',
  },
  {
    n: '04',
    titulo: 'A porta',
    corpo:
      'O sistema procura a página de contato e o formulário dentro dela. É aqui que a maioria cai: ter site não é ter porta aberta, e porta é o que a empresa publicou justamente para ser usada.',
  },
  {
    n: '05',
    titulo: 'Leitura do formulário',
    corpo:
      'Cada formulário é lido antes de ser usado: quais campos existem, quais são obrigatórios, qual plataforma monta o envio, qual o limite de caracteres. Formulário que não vai aceitar a mensagem é descartado em vez de queimado.',
  },
  {
    n: '06',
    titulo: 'A mensagem, no idioma de quem vai ler',
    corpo:
      'Nada de texto único disparado em massa. A mensagem é escrita para aquela empresa, naquele setor, com o assunto que faz sentido para ela. Quem recebe precisa ter vontade de responder, e texto genérico não produz vontade nenhuma.',
  },
  {
    n: '07',
    titulo: 'Entrega',
    corpo:
      'Uma submissão por empresa, pelo canal que ela mesma publicou. Sem comprar lista, sem comprar número, sem pagar por conversa iniciada. O destinatário recebe no mesmo lugar onde recebe o cliente dele.',
  },
  {
    n: '08',
    titulo: 'A caixa de entrada',
    corpo:
      'A resposta volta por onde a empresa escolheu responder: e-mail ou WhatsApp. Tudo cai numa caixa só, com o domínio, o remetente, o telefone e o trecho do que foi dito.',
  },
  {
    n: '09',
    titulo: 'Classificação',
    corpo:
      'Cada retorno é separado antes de chegar em alguém: resposta automática, aviso de recesso, dúvida de pessoa, recusa, indicação de outro contato. Robô que responde robô não vira reunião, e ninguém deveria perder tempo lendo isso.',
  },
  {
    n: '10',
    titulo: 'Segundo toque',
    corpo:
      'Quando quem respondeu foi uma máquina, o canal está vivo e a pessoa não leu. Aí vai um segundo toque curto, pedindo falar com gente. Teto de dois toques, e recusa humana encerra na hora.',
  },
  {
    n: '11',
    titulo: 'Reunião',
    corpo:
      'A conversa que vinga vira alvo em atendimento, com histórico, e segue no fluxo de sempre: CRM, follow-up e proposta. O sistema abre a porta, fechar continua sendo trabalho de gente.',
  },
];

const PRECO = [
  {
    degrau: 'Contato verificado',
    quando: 'A empresa existe no seu recorte, respondeu alguma coisa e entregou e-mail e telefone reais.',
    corpo:
      'É o degrau mais barato e o mais abundante. Mesmo a resposta automática serve: ela prova que o canal entrega, devolve o endereço que funciona e às vezes o telefone direto. Deixa de ser um domínio anônimo e passa a ser uma empresa alcançável.',
  },
  {
    degrau: 'Lead trabalhado',
    quando: 'Uma pessoa respondeu com pergunta, objeção ou pedido de informação, e a conversa está de pé.',
    corpo:
      'Aqui já houve trabalho: alguém leu, respondeu, recebeu contorno de objeção e, quando fazia sentido, uma segunda oferta. Custa mais porque consome tempo e consome texto pensado para aquele caso.',
  },
  {
    degrau: 'Reunião agendada',
    quando: 'Com a pessoa certa, na agenda do seu time, com horário confirmado.',
    corpo:
      'O degrau mais caro e o único que a gente realmente quer vender. É o que mais se parece com venda, e é o que a sua equipe comercial consegue transformar em contrato no mesmo dia.',
  },
];

const PRECISAMOS = [
  'O recorte: atividade, região, porte e, se existir, a lista do que nunca deve ser abordado.',
  'O que você vende, em palavras suas, inclusive o que você não vende.',
  'As três objeções que você mais ouve, e o que você responde para cada uma.',
  'O segundo produto, para quando o primeiro não serve. Muita conversa morre por falta de alternativa, não por falta de interesse.',
  'Para onde vai a reunião: agenda, responsável e horário em que vocês atendem.',
];

const Prospeccao: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Barra simples, sem âncora quebrada: os itens do <Header /> da home são
          âncoras puras (#recursos), que fora da home apontam para o nada. */}
      <header className="border-b border-gray-800">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center">
            <img src="/Prancheta4.png" alt="Piloto" className="h-8" />
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/" className="text-gray-300 transition-colors hover:text-blue-400">
              Voltar para a Piloto
            </Link>
            <a href="/#contato" className="text-gray-300 transition-colors hover:text-blue-400">
              Contato
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Herói */}
        <section className="container mx-auto px-4 pb-16 pt-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Canais Abertos
          </p>
          <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
            A sua empresa não precisa de mais uma lista. Precisa de uma conversa
            já começada.
          </h1>
          <p className="max-w-3xl text-lg text-gray-300">
            A Piloto descobre empresas do seu recorte em base pública, encontra o
            site de cada uma, encontra o formulário de contato que ela mesma
            publicou e escreve nele, com a mensagem certa para aquele negócio. A
            resposta chega numa caixa de entrada só, já separada entre robô e
            gente.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {NUMEROS.map((n) => (
              <div
                key={n.rotulo}
                className="rounded-lg border border-gray-800 bg-gray-800/40 p-6"
              >
                <div className="text-3xl font-bold text-blue-400">{n.valor}</div>
                <div className="mt-2 text-sm text-gray-400">{n.rotulo}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Números do sistema da própria Piloto, medidos em {MEDIDO_EM}. Não são
            projeção.
          </p>
        </section>

        {/* O problema, e ele vem antes da solução */}
        <section className="border-y border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-4 text-2xl font-bold">
              O problema não é achar empresa. É falar com ela.
            </h2>
            <div className="max-w-3xl space-y-4 text-gray-300">
              <p>
                Base fria grande é fácil de conseguir e impossível de trabalhar à
                mão. Com dezenas de milhares de empresas na frente, ninguém liga
                para todas, ninguém escreve para todas, e cada canal tem o seu
                pedágio: conversa iniciada no WhatsApp é paga e tem limite diário
                por número, ligação custa hora de vendedor, e disparo de e-mail
                frio em volume queima a reputação do seu domínio justo quando
                você mais precisa dele.
              </p>
              <p>
                O formulário de contato é o único canal que a empresa{' '}
                <strong className="text-white">
                  publicou para ser usado por quem ela não conhece
                </strong>
                . Está lá, aberto, esperando. A mensagem cai na mesma caixa onde
                cai o cliente dela, e quem responde responde do próprio endereço.
              </p>
              <p className="text-sm text-gray-400">
                A taxa de resposta por contato é baixa, e a gente nunca vai
                dizer o contrário. O que muda o jogo é a escala: dezenas de
                milhares de portas por dia, operadas por um servidor, sem
                ninguém digitando.
              </p>
            </div>
          </div>
        </section>

        {/* O funil desenhado, com a medição da nossa própria operação. Vem
            ANTES do texto dos onze degraus de propósito: o gráfico mostra onde a
            cadeia corta, e aí o texto explica cada corte. Na ordem inversa, o
            leitor passa por onze parágrafos sem saber qual deles importa. */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Onde a cadeia corta</h2>
          <p className="mb-8 max-w-3xl text-gray-300">
            Este é o funil da operação da própria Piloto, medido no nosso banco.
            Quase um milhão de empresas na entrada e duzentas e seis conversas na
            saída: a conta só fecha porque cada degrau descarta o que não serve
            antes de gastar o próximo, e o caro acontece no fim, com quem sobrou.
          </p>
          <Funil medidoEm={MEDIDO_EM} />
        </section>

        {/* O funil, degrau a degrau */}
        <section className="border-t border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Os onze degraus</h2>
          <p className="mb-10 max-w-3xl text-gray-300">
            O gráfico acima para no oitavo degrau, que é até onde o sistema
            responde sozinho. Os onze descrevem a cadeia inteira, da base pública
            à reunião.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {DEGRAUS.map((d) => (
              <div
                key={d.n}
                className="rounded-lg border border-gray-800 bg-gray-800/40 p-6"
              >
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="text-sm font-bold text-gray-600">{d.n}</span>
                  <h3 className="text-lg font-semibold text-blue-400">
                    {d.titulo}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-300">{d.corpo}</p>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* O exemplo. Fica depois do mecanismo e antes do preço: quem leu como
            funciona ainda não viu uma mensagem, e quem vai ver preço precisa já
            ter visto. */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Como fica, na prática</h2>
          <p className="mb-8 max-w-3xl text-gray-300">
            Todo mundo diz que escreve mensagem personalizada. O trabalho de
            verdade acontece antes: o mesmo campo &ldquo;nome&rdquo; tem nome
            diferente em cada plataforma, e errar o nome do campo não dá erro, dá
            uma submissão aceita e jogada fora.
          </p>
          <Exemplo />
        </section>

        {/* A caixa de entrada */}
        <section className="border-t border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">
              A caixa de entrada é o produto
            </h2>
            <div className="max-w-3xl space-y-4 text-gray-300">
              <p>
                Mandar mensagem é a parte fácil. O que normalmente quebra é o
                retorno: chega espalhado, chega misturado com aviso automático, e
                ninguém olha. Aqui tudo cai num lugar só, com a empresa, o
                remetente, o telefone que veio na assinatura e o trecho do que foi
                dito.
              </p>
              <p>
                E cada retorno já chega separado. Resposta automática e aviso de
                recesso não acordam ninguém no seu time, mas são registrados,
                porque provam que o canal entrega e devolvem o endereço que
                funciona. Pergunta de pessoa, recusa e indicação de outro contato
                sobem para atendimento.
              </p>
              <p>
                <strong className="text-white">
                  Resposta que não vira alvo é resposta que ninguém atende.
                </strong>{' '}
                Por isso a tela tem uma aba só para isso: quem respondeu e ainda
                não foi atendido, com o relógio correndo à vista.
              </p>
            </div>
          </div>
        </section>

        {/* Como a Piloto cobra */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Sem mensalidade. Por degrau.</h2>
          <p className="mb-10 max-w-3xl text-gray-300">
            A Piloto não cobra assinatura para manter isso no ar. Cobra por
            resultado entregue, e resultado tem três tamanhos. O valor de cada um
            sai do padrão da sua casa: o que você já paga hoje por um lead é o
            piso da conversa, e reunião agendada vale o que vale para quem vende o
            seu ticket.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {PRECO.map((p, i) => (
              <div
                key={p.degrau}
                className="flex flex-col rounded-lg border border-gray-800 bg-gray-800/40 p-6"
              >
                <div className="mb-3 flex items-baseline gap-2">
                  <span className="text-sm font-bold text-gray-600">
                    {`0${i + 1}`}
                  </span>
                  <h3 className="text-lg font-semibold text-blue-400">
                    {p.degrau}
                  </h3>
                </div>
                <p className="mb-3 text-sm font-medium text-white">{p.quando}</p>
                <p className="text-sm leading-relaxed text-gray-300">{p.corpo}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-gray-400">
            Comissão alinha o incentivo do jeito certo: se a porta não abre, a
            Piloto não ganha. Quem cobra mensalidade recebe igual no mês em que
            não entregou nada.
          </p>
        </section>

        {/* Para quem funciona */}
        <section className="border-y border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">
              Funciona melhor para B2B com nicho estreito
            </h2>
            <div className="max-w-3xl space-y-4 text-gray-300">
              <p>
                Quem vende para empresa tem uma vantagem aqui que quem vende para
                consumidor não tem: o cliente dele publica o próprio canal de
                contato e espera ser procurado por fornecedor. O setor inteiro
                trabalha assim.
              </p>
              <p>
                E quanto mais estreito o recorte, melhor o resultado. Vinte mil
                empresas de um segmento só, numa região só, rende mais do que
                duzentas mil de qualquer ramo: a mensagem fica específica, a
                objeção é previsível, e quem lê reconhece que aquilo foi escrito
                para ele.
              </p>
              <p className="text-sm text-gray-400">
                Não serve para abordar pessoa física, não serve para oferta ao
                consumidor final e não serve para quem não sabe descrever o
                próprio cliente ideal.
              </p>
            </div>
          </div>
        </section>

        {/* O que precisamos do cliente */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">O que a gente precisa de você</h2>
          <p className="mb-6 max-w-3xl text-gray-300">
            A parte técnica é nossa. O que não dá para inventar é o conteúdo da
            conversa, e são cinco coisas.
          </p>
          <ul className="max-w-3xl space-y-3">
            {PRECISAMOS.map((p, i) => (
              <li key={p} className="flex gap-4 text-gray-300">
                <span className="shrink-0 text-sm font-bold text-blue-400">
                  {`0${i + 1}`}
                </span>
                <span className="text-sm leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Limites e LGPD */}
        <section className="border-t border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">As travas, por escrito</h2>
            <p className="mb-6 max-w-3xl text-gray-300">
              Prospecção em volume sem trava vira spam, e spam queima o nome de
              quem contratou. O que o sistema faz, e não faz:
            </p>
            <ul className="max-w-3xl space-y-3 text-sm text-gray-300">
              <li>
                <strong className="text-white">Canal público, de empresa.</strong>{' '}
                Só o formulário que a própria empresa publicou no site dela para
                receber contato de desconhecido. Sem lista comprada, sem raspar
                dado pessoal, sem contato de pessoa física.
              </li>
              <li>
                <strong className="text-white">Identidade declarada.</strong> Toda
                mensagem diz quem é, de onde fala e por que está escrevendo. Não
                existe remetente disfarçado.
              </li>
              <li>
                <strong className="text-white">Uma submissão por empresa.</strong>{' '}
                O teto é de dois toques no total, e o segundo só existe quando
                quem respondeu foi uma máquina.
              </li>
              <li>
                <strong className="text-white">Recusa encerra para sempre.</strong>{' '}
                Pedido de não procurar mais entra numa lista de veto que bloqueia o
                domínio antes de qualquer fila nova, inclusive de outra campanha.
                A recusa é cumprida sem prazo de validade.
              </li>
              <li>
                <strong className="text-white">
                  Canal que não entrega sai da fila.
                </strong>{' '}
                Formulário quebrado, site fora do ar e plataforma que recusa
                submissão são marcados e descartados em vez de tentados de novo.
              </li>
            </ul>
            <p className="mt-6 max-w-3xl text-xs text-gray-500">
              Contato comercial entre empresas por canal que a destinatária
              publicou para essa finalidade é o terreno de legítimo interesse da
              LGPD, com direito de oposição atendido na hora. Esta página descreve
              as travas do sistema, não substitui a análise do seu jurídico.
            </p>
          </div>
        </section>

        {/* Chamada */}
        <section className="container mx-auto px-4 py-16">
          <div className="rounded-lg border border-gray-800 bg-gray-800/40 p-8">
            <h2 className="mb-3 text-2xl font-bold">
              Qual é o seu recorte?
            </h2>
            <p className="mb-6 max-w-2xl text-gray-300">
              Diga a atividade e a região, e a gente devolve quantas empresas
              existem ali, quantas têm site no ar e quantas têm canal de contato
              aberto. Essa conta é medida na base, não estimada, e sai antes de
              qualquer proposta.
            </p>
            <a
              href="https://wa.me/5548998589586?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Canais%20Abertos%20e%20queria%20saber%20quantas%20empresas%20tem%20no%20meu%20recorte."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Falar com a Piloto no WhatsApp
            </a>
          </div>
        </section>

        {/* O que esta página não promete */}
        <section className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-4 text-xl font-bold">
              O que esta página não promete
            </h2>
            <ul className="max-w-3xl space-y-2 text-sm text-gray-400">
              <li>
                Não promete taxa de resposta. A taxa por contato é baixa por
                natureza, e o que sustenta o modelo é o volume de portas, não a
                eficiência de cada uma.
              </li>
              <li>
                Não promete faturamento, número de reuniões nem retorno sobre o
                gasto. Quem fecha venda é o seu time, com o seu produto e o seu
                preço.
              </li>
              <li>
                Não promete contato com pessoa específica. A mensagem chega à
                caixa da empresa, e quem decide responder é ela.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8 text-sm text-gray-500">
          <p>
            Canais Abertos, um sistema da{' '}
            <Link to="/" className="text-blue-400 hover:underline">
              Piloto
            </Link>
            . Florianópolis, Santa Catarina. Números medidos em {MEDIDO_EM}.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Prospeccao;
