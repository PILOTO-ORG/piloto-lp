import React from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// O FUNIL, DESENHADO
//
// ⛔ A BARRA MEDE CONVERSÃO DE DEGRAU, NÃO TAMANHO ABSOLUTO, e essa escolha foi
// feita depois de desenhar o errado e medir. Primeira versão: barra proporcional
// ao total, em escala logarítmica. Medido no navegador, as larguras saíram 100%,
// 95,0%, 93,0% e 92,6% nos quatro primeiros degraus, ou seja quatro barras
// visualmente idênticas escondendo que o degrau 2 descarta 327.898 empresas. O
// log comprime justamente onde estão os números grandes.
//
// Escala linear sobre o total é pior ainda: 206 em 926.805 é 0,02% da largura,
// meio pixel, e o gráfico passa a dizer "não sobrou nada" quando o que ele
// deveria dizer é "sobrou pouco e o pouco é o produto".
//
// A saída é a barra encodar OUTRA coisa: o percentual do degrau imediatamente
// acima. Aí o degrau 5 aparece curto porque é curto (20,6% sobreviveram), o 8
// aparece como um fio porque é um fio (0,52%), e a magnitude absoluta vai por
// escrito, em número, que é onde número de sete dígitos se lê melhor mesmo. Sem
// escala torta, sem legenda de escala, sem ressalva.
//
// ⚠️ OS NÚMEROS SÃO DE UMA MEDIÇÃO SÓ, com data e hora, e vêm de
// `demo.contato_funil` em produção. Misturar número de medições diferentes na
// mesma peça produz um funil que cresce no meio: a fila anda a cada minuto, e
// um degrau lido às 17h com o de cima lido às 15h dá porcentagem acima de 100%.
// Quem atualizar atualiza a lista inteira, de uma vez, com o `MEDIDO_EM` junto.
//
// ⚠️ O GRÁFICO PARA NO DEGRAU 8 DE PROPÓSITO. A cadeia tem onze degraus, e os
// três últimos (resposta escrita por gente, alvo no CRM, em atendimento) medem o
// que a equipe comercial da Piloto fez com o retorno, não o que o mecanismo
// entrega. Publicar "em atendimento: 0" numa página de venda seria publicar o
// nosso próprio atraso de operação como se fosse teto do produto. Os onze
// degraus continuam descritos em texto logo abaixo; o que esta peça desenha é
// até onde o sistema responde sozinho.
// ─────────────────────────────────────────────────────────────────────────────

export interface DegrauMedido {
  n: number;
  rotulo: string;
  quantidade: number;
  /** Percentual do degrau imediatamente acima. O primeiro não tem. */
  pct: number | null;
  /** Em uma frase: o que sai da cadeia neste degrau, e por quê. */
  descarte: string;
}

/** Medido em produção (`demo.contato_funil`) em 30/12/2026 às 17h32. */
export const DEGRAUS_MEDIDOS: DegrauMedido[] = [
  {
    n: 1,
    rotulo: 'Empresas com domínio descoberto',
    quantidade: 926805,
    pct: null,
    descarte: 'O ponto de partida: CNPJ da base pública com um domínio atribuído.',
  },
  {
    n: 2,
    rotulo: 'Com endereço de site medido',
    quantidade: 598907,
    pct: 64.62,
    descarte: 'Saem aqui os domínios sem site atribuível à empresa.',
  },
  {
    n: 3,
    rotulo: 'Entraram na sonda de formulário',
    quantidade: 501721,
    pct: 83.77,
    descarte: 'A sonda ainda não alcançou o resto. É fila, não recusa.',
  },
  {
    n: 4,
    rotulo: 'Com veredito de porta carimbado',
    quantidade: 484812,
    pct: 96.63,
    descarte: 'Site fora do ar, domínio estacionado e página de hospedagem.',
  },
  {
    n: 5,
    rotulo: 'Porta de formulário aberta',
    quantidade: 99877,
    pct: 20.6,
    descarte: 'O corte mais duro da cadeia: ter site não é ter porta aberta.',
  },
  {
    n: 6,
    rotulo: 'Entraram na fila de envio',
    quantidade: 85260,
    pct: 85.36,
    descarte: 'Fora do recorte da campanha, ou em lista de não insistir.',
  },
  {
    n: 7,
    rotulo: 'Mensagem entregue de verdade',
    quantidade: 39626,
    pct: 46.48,
    descarte: 'O próprio formulário recusou: campo obrigatório oculto, captcha, site que caiu na hora.',
  },
  {
    n: 8,
    rotulo: 'Empresas que responderam',
    quantidade: 206,
    pct: 0.52,
    descarte: 'Resposta de gente e resposta automática, as duas contam como canal que entrega.',
  },
];

const nf = new Intl.NumberFormat('pt-BR');

/** Largura da barra: o percentual exato do degrau de cima, sem transformação
 *  nenhuma. O primeiro degrau não tem degrau acima, então é a régua, 100%.
 *  Piso de 0,6% só para que 0,52% continue sendo um fio visível em vez de
 *  largura zero, que leria como "não aconteceu" em vez de "aconteceu pouco". */
function largura(pct: number | null): number {
  if (pct == null) return 100;
  return Math.max(pct, 0.6);
}

const Funil: React.FC<{ medidoEm: string }> = ({ medidoEm }) => {
  const primeiro = DEGRAUS_MEDIDOS[0];
  const ultimo = DEGRAUS_MEDIDOS[DEGRAUS_MEDIDOS.length - 1];

  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900/60">
        {/* Cabeçalho da peça: o que o gráfico mede, e a magnitude que a barra
            de conversão não consegue mostrar, escrita por extenso. */}
        <div className="border-b border-gray-800 bg-gray-800/40 px-5 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              A cadeia, medida na nossa própria operação
            </span>
            <span className="text-xs text-gray-500">medido em {medidoEm}</span>
          </div>
          <p className="mt-1.5 text-xs text-gray-500">
            De{' '}
            <strong className="font-mono font-semibold text-gray-300">
              {nf.format(primeiro.quantidade)}
            </strong>{' '}
            empresas a{' '}
            <strong className="font-mono font-semibold text-gray-300">
              {nf.format(ultimo.quantidade)}
            </strong>{' '}
            conversas. Cada barra mede quanto sobreviveu do degrau logo acima.
          </p>
        </div>

        <ol className="m-0 list-none p-0">
          {DEGRAUS_MEDIDOS.map((d, i) => {
            const w = largura(d.pct);
            const corta = d.pct != null && d.pct < 50;
            const anterior = i > 0 ? DEGRAUS_MEDIDOS[i - 1].quantidade : null;
            const saiu = anterior != null ? anterior - d.quantidade : null;

            return (
              <li
                key={d.n}
                className="border-b border-gray-800/70 px-5 py-4 last:border-b-0 hover:bg-gray-800/20"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="w-6 shrink-0 font-mono text-xs text-gray-600">
                    {String(d.n).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-sm font-medium text-gray-200">
                    {d.rotulo}
                  </span>
                  <span className="font-mono text-base font-semibold tabular-nums text-white">
                    {nf.format(d.quantidade)}
                  </span>
                  {d.pct != null && (
                    <span
                      className={[
                        'shrink-0 rounded px-1.5 py-0.5 font-mono text-xs tabular-nums',
                        corta
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'bg-gray-700/40 text-gray-400',
                      ].join(' ')}
                    >
                      {d.pct.toFixed(2).replace('.', ',')}%
                    </span>
                  )}
                </div>

                {/* A barra. `aria-hidden` porque o número e a porcentagem já
                    estão escritos acima: leitor de tela não precisa ouvir a
                    mesma coisa duas vezes.
                    O primeiro degrau é a régua, não uma conversão de 100%, por
                    isso vem listrado em cinza em vez de preenchido em azul: barra
                    azul cheia no topo leria como "este degrau não perdeu nada". */}
                <div
                  aria-hidden="true"
                  className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800"
                >
                  <div
                    className={[
                      'h-full rounded-full',
                      d.pct == null
                        ? 'bg-[repeating-linear-gradient(135deg,#374151_0_5px,#1f2937_5px_10px)]'
                        : corta
                          ? 'bg-gradient-to-r from-amber-600 to-amber-400'
                          : 'bg-gradient-to-r from-blue-700 to-blue-400',
                    ].join(' ')}
                    style={{ width: `${w}%` }}
                  />
                </div>

                <p className="mt-2 ml-9 text-xs leading-relaxed text-gray-500">
                  {saiu != null && saiu > 0 && (
                    <span className="mr-1 font-mono text-gray-600">
                      {nf.format(saiu)} saíram:
                    </span>
                  )}
                  {d.descarte}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-gray-500">
        A barra e a porcentagem medem a mesma coisa: quanto do degrau de cima
        chegou neste. Em âmbar, os três degraus que perdem mais da metade, que é
        onde a cadeia realmente corta. O primeiro degrau vem listrado porque é a
        régua, não uma conversão. Os números saem do nosso sistema, não de
        projeção.
      </figcaption>
    </figure>
  );
};

export default Funil;
