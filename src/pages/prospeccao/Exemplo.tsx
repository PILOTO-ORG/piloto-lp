import React from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// O EXEMPLO: ler o formulário antes de escrever nele
//
// Esta peça existe porque a frase "a mensagem é escrita para aquele negócio" é
// abstrata até alguém ver uma. E porque a parte difícil do produto não é
// escrever: é que o mesmo conceito ("nome") tem nome de campo diferente em cada
// plataforma, e mandar `nome` para um formulário que espera `your-name` é uma
// submissão perdida sem erro nenhum na tela.
//
// ⚠️ OS NOMES DE CAMPO SÃO MEDIDOS, não inventados para ilustrar. Saíram de
// `demo.contato_formulario` em 30/12/2026 às 17h32, contando só os formulários
// com veredito `preenchivel`:
//
//   nome               23.120      mensagem                19.104
//   form_fields[name]  19.043      form_fields[message]    14.701
//   name               12.032      message                 11.460
//   your-name          11.059      your-message            10.189
//   form_fields[nome]   3.164      wpforms[fields][2]       2.062
//   Nome                1.999      form_fields[mensagem]    1.995
//
// E a distribuição de plataforma, no mesmo recorte: 48,1% sem marca nenhuma,
// 22,6% Contact Form 7, 17,8% Elementor, 5,8% WPForms, 2,3% Gravity. O
// formulário típico tem 4 ou 5 campos.
//
// ⛔ A EMPRESA DO EXEMPLO NÃO EXISTE, e isso é deliberado. Publicar o formulário
// e a mensagem de uma empresa real seria expor um terceiro que nunca pediu para
// aparecer numa página de venda, e expor junto o endereço de contato dele. A
// ESTRUTURA é real (nomes de campo medidos, plataforma real, limite de
// caracteres real); o destinatário é descrito, não nomeado.
//
// ⚠️ O RODAPÉ DE "ME DIZ QUE NÃO" NÃO É ENFEITE DO EXEMPLO. Ele vai em toda
// mensagem, é o que alimenta a lista de veto, e é o que sustenta a legitimidade
// do canal. Se alguém reescrever esta peça, ele continua.
// ─────────────────────────────────────────────────────────────────────────────

/** Os campos como a sonda os encontrou. `obrigatorio` e `limite` são o que o
 *  HTML declarava: só 22% dos formulários declaram `maxlength`, então na maioria
 *  dos casos o limite é estimado e o sistema trata como se fosse apertado. */
const CAMPOS_LIDOS = [
  { nome: 'your-name', tipo: 'text', obrigatorio: true, vira: 'Nome' },
  { nome: 'your-email', tipo: 'email', obrigatorio: true, vira: 'E-mail' },
  { nome: 'your-subject', tipo: 'text', obrigatorio: false, vira: 'Assunto' },
  { nome: 'your-message', tipo: 'textarea', obrigatorio: true, vira: 'Mensagem' },
  { nome: '_wpcf7', tipo: 'oculto', obrigatorio: true, vira: 'id do formulário' },
];

const APELIDOS_DE_NOME = [
  { campo: 'nome', n: '23.120' },
  { campo: 'form_fields[name]', n: '19.043' },
  { campo: 'name', n: '12.032' },
  { campo: 'your-name', n: '11.059' },
  { campo: 'form_fields[nome]', n: '3.164' },
  { campo: 'Nome', n: '1.999' },
];

const Exemplo: React.FC = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* ── LADO A: o que a sonda leu ───────────────────────────────────── */}
      <figure className="m-0 overflow-hidden rounded-xl border border-gray-800 bg-gray-900/60">
        <figcaption className="flex items-baseline justify-between gap-2 border-b border-gray-800 bg-gray-800/40 px-5 py-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            1. O formulário, como o sistema leu
          </span>
          <span className="font-mono text-xs text-gray-600">contact-form-7</span>
        </figcaption>

        <div className="space-y-2 p-5">
          {CAMPOS_LIDOS.map((c) => (
            <div
              key={c.nome}
              className="flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded border border-gray-800/80 bg-gray-800/30 px-3 py-2"
            >
              <code className="font-mono text-sm text-blue-300">{c.nome}</code>
              <span className="text-xs text-gray-600">{c.tipo}</span>
              {c.obrigatorio && (
                <span className="rounded bg-gray-700/50 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-400">
                  obrigatório
                </span>
              )}
              <span className="ml-auto text-xs text-gray-500">{c.vira}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 px-5 py-4">
          <p className="text-xs leading-relaxed text-gray-500">
            O campo oculto <code className="font-mono text-gray-400">_wpcf7</code>{' '}
            é o que diz ao site qual formulário está respondendo. Sem ele a
            submissão é aceita e descartada, sem erro na tela. É por isso que o
            formulário é lido antes de ser usado, e não depois.
          </p>
        </div>
      </figure>

      {/* ── LADO B: o que o sistema escreveu ────────────────────────────── */}
      <figure className="m-0 overflow-hidden rounded-xl border border-blue-900/60 bg-gray-900/60">
        <figcaption className="flex items-baseline justify-between gap-2 border-b border-blue-900/60 bg-blue-950/30 px-5 py-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            2. A mensagem, escrita para aquele negócio
          </span>
          <span className="font-mono text-xs text-gray-600">1 de 1</span>
        </figcaption>

        <div className="space-y-3 p-5 text-sm">
          <div className="flex gap-2 border-b border-gray-800 pb-2">
            <span className="w-20 shrink-0 text-xs text-gray-600">Assunto</span>
            <span className="text-gray-200">
              Corte e dobra em lote para a linha de montagem de vocês
            </span>
          </div>
          <div className="space-y-3 leading-relaxed text-gray-300">
            <p>
              Boa tarde. Vi que vocês fabricam estrutura metálica sob projeto e
              atendem montadora aqui da região.
            </p>
            <p>
              A gente trabalha com corte e dobra em lote, com prazo fechado por
              pedido. Quem tem produção sob projeto costuma perder dia esperando
              terceirizado, e é exatamente esse dia que a gente devolve.
            </p>
            <p>
              Se fizer sentido, respondo com prazo e preço para a peça que vocês
              mais repetem. Se não fizer, me diz que não que eu não insisto.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 px-5 py-4">
          <p className="text-xs leading-relaxed text-gray-500">
            A empresa deste exemplo não existe: a estrutura do formulário é real,
            o destinatário é descrito. O fecho{' '}
            <strong className="text-gray-400">
              &ldquo;me diz que não que eu não insisto&rdquo;
            </strong>{' '}
            vai em toda mensagem, e quem responde isso entra numa lista que encerra
            o domínio para sempre, inclusive para outras campanhas.
          </p>
        </div>
      </figure>

      {/* ── A FAIXA: por que ler antes é obrigatório ─────────────────────── */}
      <div className="rounded-xl border border-gray-800 bg-gray-800/20 p-5 lg:col-span-2">
        <p className="mb-3 text-sm font-medium text-gray-200">
          O mesmo campo &ldquo;nome&rdquo;, como ele realmente aparece nos
          formulários que a Piloto já leu
        </p>
        <div className="flex flex-wrap gap-2">
          {APELIDOS_DE_NOME.map((a) => (
            <span
              key={a.campo}
              className="inline-flex items-baseline gap-2 rounded-md border border-gray-800 bg-gray-900/70 px-2.5 py-1.5"
            >
              <code className="font-mono text-xs text-blue-300">{a.campo}</code>
              <span className="font-mono text-[10px] tabular-nums text-gray-600">
                {a.n}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          Seis grafias para a mesma coisa, e essas são só as seis mais comuns.
          Mandar <code className="font-mono text-gray-400">nome</code> para um
          formulário que espera{' '}
          <code className="font-mono text-gray-400">your-name</code> não dá erro:
          dá uma submissão que o site aceita e joga fora. Por isso cada formulário
          é lido campo a campo antes de receber qualquer coisa, e por isso 48,1%
          deles, os que não carregam marca de plataforma nenhuma, são o trabalho de
          verdade.
        </p>
      </div>
    </div>
  );
};

export default Exemplo;
