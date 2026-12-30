// Metadados por rota: fonte ÚNICA para o <head>.
//
// O problema que isto resolve (medido em 10/10/2026): as seis rotas serviam o
// MESMO <head>, porque o index.html é único e nada atualizava a tag por rota.
// Três consequências:
//
// 1. `canonical` apontava para https://www.piloto.life/ em TODAS as rotas, ou
//    seja, /nanda declarava ser duplicata da home. Isso instrui o Google a NÃO
//    indexar as subpáginas, enquanto o sitemap.xml pede para indexar as seis.
//    O site se contradizia.
// 2. Título e descrição iguais nas seis: nenhuma delas se diferencia na busca.
// 3. og:title e og:url iguais: compartilhar /nanda no WhatsApp mostrava o card
//    da home, com a URL da home.
//
// Este arquivo é lido por DOIS consumidores, e é por isso que ele é um .ts
// simples, sem import de React:
//
// - src/seo/Seo.tsx, em tempo de execução, para a navegação pelo app;
// - scripts/gerar-html-por-rota.mjs, no build, que emite um HTML real por rota.
//   Esse segundo é o que importa de verdade: rastreador de rede social não
//   executa JavaScript, então só vê o que está no HTML servido.

export interface MetaRota {
  path: string;
  title: string;
  description: string;
  /** Fora do índice e fora do sitemap. Ver o comentário de `parceiros`. */
  noindex?: boolean;
}

export const SITE = 'https://www.piloto.life';

/** Imagem de compartilhamento padrão, quando a rota não tem uma própria. */
export const OG_IMAGE = `${SITE}/images/hero/objetivo-1600.webp`;

export const ROTAS: MetaRota[] = [
  {
    path: '/',
    title: 'Piloto | A operação da sua empresa num app só, com IA que executa',
    description:
      'A Piloto reúne num sistema só o que hoje está espalhado entre planilha, caderno e conversa solta. Prospecção, atendimento, operação e financeiro, com agentes de IA. 21 módulos no ar.',
  },
  {
    path: '/nanda',
    title: 'Nanda | Atendimento imobiliário com IA no WhatsApp | Piloto',
    description:
      'A Nanda atende, entende o que o cliente procura e recomenda imóveis pelo WhatsApp, 24 horas por dia. Assistente de IA para o setor imobiliário.',
  },
  {
    path: '/james',
    title: 'James | Automatize seus sistemas pelo WhatsApp | Piloto',
    description:
      'O James integra processos e gera relatórios automáticos a partir de uma mensagem no WhatsApp, sem você trocar de aplicativo.',
  },
  {
    path: '/fabricio',
    title: 'Fabricio | Negociação de compras com IA | Piloto',
    description:
      'O Fabricio compara orçamentos, identifica o melhor custo e negocia automaticamente, para reduzir despesa sem perder qualidade.',
  },
  {
    path: '/luana',
    title: 'Luana | IA que cria posts e responde directs no Instagram | Piloto',
    description:
      'A Luana gera publicações e responde mensagens diretas no Instagram com o tom de voz da sua conta, treinada nos seus próprios posts.',
  },
  {
    // ⚠️ FORA DO ÍNDICE de propósito, decidido em 10/10/2026.
    //
    // A página é um PLACEHOLDER: os três "parceiros" são "Empresa Alpha",
    // "Beta Consultoria" e "Gamma Tecnologia", e as três fotos
    // (/images/partner-*.jpg) não existem no repositório. Estava no sitemap e
    // no llms.txt, ou seja, a Piloto pedia ao Google para indexar nomes de
    // parceiro inventados e três imagens quebradas.
    //
    // A rota continua existindo para não quebrar link que já exista por aí.
    // Quando houver parceiro de verdade, tirar o noindex e repor no sitemap.
    path: '/parceiros',
    title: 'Parceiros | Piloto',
    description: 'Empresas e integrações parceiras da Piloto.',
    noindex: true,
  },
  {
    // Subcategoria do site, criada em 14/12/2026.
    //
    // O título e a descrição falam de MEDIÇÃO, não de investimento, e isso é
    // deliberado: é o que o material sustenta (ver o comentário no topo de
    // src/pages/bit/index.tsx). Descrição que prometa retorno aqui vira anúncio
    // de oferta pública indexado pelo Google, com a URL da Piloto no rodapé.
    path: '/bit',
    title: 'Projeto bit | Medição de estratégia quantitativa | Piloto',
    description:
      'O bit é a frente de pesquisa quantitativa da Piloto: um aparato que reprova estratégia sem vantagem real, com Sharpe deflacionado, custo embutido e teste do próprio arnês. Inclui o registro do que ele reprovou.',
  },
  {
    // Subcategoria do site, criada em 19/12/2026 e reescrita no mesmo dia.
    //
    // ⛔ A versão anterior indexava "Comentário vira pedido", e isso era uma
    // promessa que o produto NÃO sustenta: ler comentário de live
    // automaticamente depende de Acesso Avançado da Meta, que não está
    // concedido. O que está ligado e provado em venda real (17/12, com áudio,
    // botões, imagem e portão de atendente humano) é a resposta no WhatsApp.
    // Título e descrição falam disso, e de nada além disso.
    //
    // A descrição também não promete faturamento: a página inteira é
    // construída sobre a conta que o lojista faz com os números dele (ver o
    // comentário no topo de src/pages/live/index.tsx).
    // ⚠️ A descrição carrega a promoção de fim de ano, que VENCE em 31/12/2026.
    // Em 01/01/2027 ela passa a indexar oferta morta. Quando `PROMO.ativa` em
    // src/pages/live/index.tsx virar false, a frase da promoção sai daqui
    // junto, senão o Google serve R$ 100 para uma página que não tem mais.
    path: '/live',
    title: 'Live 24 horas no Instagram | A loja que não fecha | Piloto',
    description:
      'A sua loja fica ao vivo o dia inteiro e o perfil aparece na frente da barra de stories. Quem pergunta de madrugada recebe resposta na hora pelo WhatsApp, com a peça reservada e o link de pagamento. Até 31/12 o primeiro mês sai por R$ 100, com devolução se não entrar pedido fora do horário da loja.',
  },
  {
    // Subcategoria do site, criada em 30/12/2026.
    //
    // O título e a descrição falam de VOLUME e de MECANISMO, nunca de taxa de
    // conversão nem de número de reuniões. A medição honesta na data era 218
    // retornos em 82.946 entregas de uma janela de dois dias, e indexar
    // percentual de janela imatura é publicar número que vai envelhecer errado.
    //
    // ⚠️ A descrição carrega três números medidos. Quem atualizar a página
    // atualiza aqui junto: o Google serve esta frase por semanas, e número
    // defasado no resultado de busca é promessa que a página não cumpre mais.
    //
    // ⛔ O terceiro número nasceu ERRADO e foi corrigido no mesmo dia: dizia
    // 82.946, que é o total de linhas de `demo.contato_envio` (tentativa
    // recusada, barrada e caída incluídas), não conversa iniciada. Conversa
    // iniciada é `veredito = 'enviado'`, medido em 39.377. Ver o bloco no topo
    // de src/pages/prospeccao/index.tsx.
    path: '/prospeccao',
    title: 'Canais Abertos | Prospecção B2B pelo formulário do site | Piloto',
    description:
      'A Piloto descobre empresas do seu recorte em base pública, acha o site e o formulário de contato de cada uma e escreve nele com a mensagem certa para aquele negócio. 926.805 empresas mapeadas, 99.160 canais verificados, 39.377 conversas iniciadas com entrega confirmada. Sem mensalidade: comissão por contato, por lead trabalhado ou por reunião agendada.',
  },
];

export const metaDaRota = (path: string): MetaRota => {
  const limpo = path.replace(/\/+$/, '') || '/';
  return ROTAS.find((r) => r.path === limpo) ?? ROTAS[0];
};
