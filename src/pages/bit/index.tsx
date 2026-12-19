import React from 'react';
import { Link } from 'react-router-dom';

// Subcategoria /bit, criada em 14/12/2026.
//
// MOLDURA: esta página descreve um APARATO DE MEDIÇÃO de estratégia, não um
// produto de investimento. A diferença não é de estilo, é o que o material
// sustenta: o sistema operou 35 dias com capital real e destruiu 82,7% do que
// foi depositado, e a borda (vantagem estatística) NÃO está medida. Qualquer
// frase que prometa retorno, ofereça cota ou convide a copiar operação seria
// oferta pública de valor mobiliário sem registro (CVM 160) e gestão de recurso
// de terceiro sem autorização (CVM 21).
//
// Por isso, três coisas que esta página NÃO tem, e é de propósito:
// formulário de cadastro, qualquer número de rentabilidade, e qualquer verbo no
// futuro sobre ganho. O que ela tem é o que foi medido, inclusive o prejuízo.
//
// ⚠️ O <Header /> da home NÃO é usado aqui: os quatro itens dele são âncoras
// puras (#recursos, #clientes...), que fora da home apontam para elemento que
// não existe. A barra abaixo repete o logo e usa caminho absoluto (/#recursos),
// que funciona de qualquer rota.

const NUMEROS = [
  { valor: '622 mil', rotulo: 'sinais registrados desde agosto de 2026' },
  { valor: '35 dias', rotulo: 'de operação com capital real, hoje desligada' },
  { valor: '3 teses', rotulo: 'reprovadas pelo próprio aparato, com evidência' },
];

const TESTES = [
  {
    titulo: 'Sharpe deflacionado',
    corpo:
      'Testar 200 variações e publicar a melhor não produz uma descoberta, produz o máximo de 200 sorteios. A deflação desconta o número de tentativas antes de deixar qualquer resultado contar.',
  },
  {
    titulo: 'Custo embutido antes do sinal',
    corpo:
      'Taxa e spread entram no cálculo antes da discussão de sinal, não somados no fim. Estratégia de giro alto costuma morrer exatamente aqui, e quem soma custo depois sempre acha que tem vantagem.',
  },
  {
    titulo: 'Teste do arnês',
    corpo:
      'Antes de confiar na medição, a medição é testada: planta-se alfa sintético nos dados e confere-se se o aparato acha. Se ele não encontra o que foi plantado de propósito, ele não tem autoridade para reprovar nada.',
  },
  {
    titulo: 'Quebra por horizonte',
    corpo:
      'O mesmo sinal é medido em janelas diferentes. Foi esse teste que matou a tese mais cara: uma persistência de +0,78 virou -0,18 quando o horizonte foi quebrado. O sinal não existia, existia o jeito de olhar.',
  },
];

const Bit: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Barra simples, sem âncora quebrada */}
      <header className="border-b border-gray-800">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center">
            <img src="/Prancheta4.png" alt="Piloto" className="h-8" />
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/" className="text-gray-300 transition-colors hover:text-blue-400">
              Voltar para a Piloto
            </Link>
            <a
              href="/#contato"
              className="text-gray-300 transition-colors hover:text-blue-400"
            >
              Contato
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Herói */}
        <section className="container mx-auto px-4 pb-16 pt-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Projeto bit
          </p>
          <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
            Um aparato que responde uma pergunta só: esta estratégia tem vantagem
            real, ou foi sorte?
          </h1>
          <p className="max-w-3xl text-lg text-gray-300">
            O bit é a frente de pesquisa quantitativa da Piloto. Ele não busca
            acertar o mercado: ele existe para reprovar estratégia que não se
            sustenta, com evidência que aguenta contestação. A primeira coisa que
            ele fez foi reprovar as nossas.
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
        </section>

        {/* O aviso, e ele vem ANTES de qualquer descrição elogiosa */}
        <section className="border-y border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-4 text-2xl font-bold">
              O número que normalmente não se publica
            </h2>
            <div className="max-w-3xl space-y-4 text-gray-300">
              <p>
                Em 2026 o sistema operou 35 dias com capital real e{' '}
                <strong className="text-white">
                  destruiu 82,7% do que foi depositado
                </strong>
                . A execução foi ligada antes de existir borda medida, que é
                exatamente o erro que o aparato existia para impedir. O aparato
                estava certo, a decisão de operar passou por cima dele.
              </p>
              <p>
                A execução está desligada desde então. O que continua de pé, e é o
                que esta página descreve, é a medição.
              </p>
              <p className="text-sm text-gray-400">
                Este número está aqui porque sem ele o resto não vale nada. Quem
                mostra só a curva que subiu está vendendo, não medindo.
              </p>
            </div>
          </div>
        </section>

        {/* Como ele reprova */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">Os quatro testes</h2>
          <p className="mb-10 max-w-3xl text-gray-300">
            Toda estratégia que entra passa por estes quatro. Três teses próprias
            morreram no caminho, e a lista de mortos é parte do registro.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {TESTES.map((t) => (
              <div
                key={t.titulo}
                className="rounded-lg border border-gray-800 bg-gray-800/40 p-6"
              >
                <h3 className="mb-3 text-lg font-semibold text-blue-400">
                  {t.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">{t.corpo}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Por dentro */}
        <section className="border-t border-gray-800 bg-gray-800/30">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-3 text-2xl font-bold">Por dentro</h2>
            <p className="mb-6 max-w-3xl text-gray-300">
              FastAPI assíncrono, PostgreSQL e Docker, no ar desde agosto de 2026.
              A decisão de arquitetura que mais pagou: tudo que o sistema decide é
              gravado com o motivo da decisão, não só com o resultado. Dá para
              perguntar por que ele fez algo num dia e numa hora específicos, e
              receber resposta.
            </p>
            <p className="max-w-3xl text-gray-300">
              Sistema que não sabe explicar o próprio passado não pode ser
              auditado, e o que não pode ser auditado não pode ser melhorado.
            </p>
          </div>
        </section>

        {/* Fora de cripto */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-3 text-2xl font-bold">
            A pergunta não é sobre cripto
          </h2>
          <p className="mb-6 max-w-3xl text-gray-300">
            Cripto foi só onde o dado era barato e contínuo o bastante para testar
            o método. A pergunta "isto tem vantagem real ou é ruído?" é a mesma em
            campanha de marketing, em política de preço, em modelo de crédito e em
            teste A/B de produto. É o mesmo aparato, e é por isso que ele mora
            dentro da Piloto.
          </p>
          <div className="rounded-lg border border-gray-800 bg-gray-800/40 p-6">
            <h3 className="mb-2 text-lg font-semibold">
              Se você mede alguma coisa que decide dinheiro
            </h3>
            <p className="mb-5 text-sm text-gray-300">
              A conversa que interessa aqui é técnica: como a sua casa decide que
              uma estratégia morreu. Não há produto para vender nesta página, não
              há cadastro e não há cota.
            </p>
            <a
              href="https://wa.me/5548998589586?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20do%20projeto%20bit%20e%20queria%20conversar%20sobre%20medi%C3%A7%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Falar com a Piloto no WhatsApp
            </a>
          </div>
        </section>

        {/* O que esta página não é */}
        <section className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-4 text-xl font-bold">O que esta página não é</h2>
            <ul className="max-w-3xl space-y-2 text-sm text-gray-400">
              <li>
                Não é oferta de investimento, de cota, de fundo ou de clube. A
                Piloto não é administradora nem gestora de recursos de terceiros.
              </li>
              <li>
                Não é recomendação de compra ou de venda de nenhum ativo, nem
                promessa de retorno. O resultado medido até hoje é negativo.
              </li>
              <li>
                Não é convite para copiar operação. Nada aqui é sinal para
                seguir.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8 text-sm text-gray-500">
          <p>
            Projeto bit, uma frente de pesquisa da{' '}
            <Link to="/" className="text-blue-400 hover:underline">
              Piloto
            </Link>
            . Florianópolis, Santa Catarina.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Bit;
