import { motion } from 'framer-motion';
import {
  Users,
  FileText,
  Gavel,
  MapPin,
  Linkedin,
  Instagram,
  Radar,
  Phone,
  Bot,
  Sparkles,
  QrCode,
  MessageSquare,
  ScanText,
  MessageCircle,
  Package,
  Calendar,
  ClipboardList,
  CalendarCheck,
  Boxes,
  LayoutDashboard,
  DollarSign,
  ArrowUpRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Os módulos abaixo espelham o registro de app.piloto.life
// (piloto-frontend, src/modules/registry.tsx): mesmos rótulos, mesmos grupos,
// mesmo status. Quando um módulo mudar lá, mudar aqui — senão a landing promete
// o que o app não entrega.
//
// CONFERIDO em 09/10/2026 contra o registro: 31 módulos, 28 'ativo' e 3
// 'roadmap'. Tirando o grupo 'sistema' (5) e as duas omissões de propósito
// abaixo, sobram os 21 que esta seção mostra. Se for mexer aqui, recontar — o
// número aparece no texto de abertura.
//
// Nesta rodada entraram quatro que já estavam 'ativo' no app e faltavam aqui:
// Prospecção, Instagram, QR Code e Sugestão de resposta. E caíram os selos "em
// evolução" de WhatsApp e Agentes, que viraram 'ativo' no registro em 29/09.
//
// Ficaram de fora, de propósito: Restaurante (é o cardápio da Toca da Onça,
// cliente específico), Freelas (prospecção da própria Piloto, não do cliente),
// e o grupo 'sistema' inteiro — Base da navegação (só faz sentido com a
// extensão instalada), Configurações e Usuários (conta e acesso, não é
// recurso), Fontes públicas e Importar planilha. Esta última virou a linha de
// apoio do cabeçalho, onde vende melhor do que como cartão.
//
// Os ícones seguem o registro do app, com duas exceções: lá 'emails' e
// 'extracao' usam MessageSquare, e 'canais' e 'recursos' usam CalendarCheck.
// Dois ícones iguais lado a lado numa grade parecem defeito, então a leitura de
// mensagens ganhou ScanText e a capacidade ganhou Boxes.

interface Recurso {
  label: string;
  icon: LucideIcon;
  descricao: string;
  emEvolucao?: boolean;
  /** Página própria do módulo, quando ele tem uma (hoje só o QR Code). */
  link?: { href: string; rotulo: string };
}

interface Grupo {
  titulo: string;
  resumo: string;
  recursos: Recurso[];
}

const GRUPOS: Grupo[] = [
  {
    titulo: 'Comercial',
    resumo: 'Achar e conquistar cliente',
    recursos: [
      {
        label: 'Prospecção',
        icon: Radar,
        descricao:
          'Quem existe lá fora, vindo de quatro fontes: a base CNPJ da Receita Federal, o Google Maps, as redes sociais e a sua própria planilha. Filtra por ramo, cidade, porte e data de abertura, e o resultado cai direto na fila do CRM.',
      },
      {
        label: 'Aquisição & CRM',
        icon: Users,
        descricao:
          'Do lead descoberto ao cliente na carteira, numa fila só. Monta trilhas de contato e automações que iniciam a conversa e sabem continuar de onde parou, com campanhas e funil por etapa.',
      },
      {
        label: 'Orçamentos',
        icon: FileText,
        descricao:
          'Propostas com modelos por ramo, PDF e assinatura digital pelo gov.br.',
      },
      {
        label: 'Licitações',
        icon: Gavel,
        descricao:
          'Contratos públicos do PNCP filtrados pelo que a sua empresa vende, com o prazo em destaque e a proposta montada até a assinatura.',
      },
      {
        label: 'Mapa',
        icon: MapPin,
        descricao:
          'Prospecção pelo Google Places com rota real de visita. Na mesma tela, as camadas públicas do terreno.',
      },
      {
        label: 'LinkedIn',
        icon: Linkedin,
        descricao:
          'Qualifica as pessoas e os posts que você vê no LinkedIn e redige a abordagem.',
      },
      {
        label: 'Instagram',
        icon: Instagram,
        descricao:
          'Cresce a conta seguindo quem é da região, mede quanto cada fonte rende de seguidor e recicla quem não retribui. O teto por dia e por hora fica no servidor, porque rajada é o que a plataforma corta.',
      },
    ],
  },
  {
    titulo: 'Atendimento',
    resumo: 'Falar com quem já chegou',
    recursos: [
      {
        label: 'WhatsApp',
        icon: Phone,
        descricao:
          'Caixa de entrada em tempo real, com etiquetas, respostas rápidas, transcrição de áudio e Kanban. Liga o número pela Cloud API da Meta, em coexistência (sem tirar o WhatsApp do celular), ou por QR.',
      },
      {
        label: 'Agentes',
        icon: Bot,
        descricao:
          'Agentes de IA e regras por evento, com interação em tempo real.',
      },
      {
        label: 'Sugestão de resposta',
        icon: Sparkles,
        descricao:
          'A IA redige a resposta ao cliente juntando a conversa recente, o histórico, os dados do negócio com preço e o estilo da casa. Não existe botão de enviar: responder continua sendo ato de gente.',
      },
      {
        label: 'QR Code',
        icon: QrCode,
        descricao:
          'A plaquinha de balcão que leva à avaliação no Google, ao Pix ou ao WhatsApp. O destino você troca sem reimprimir nada, porque o papel aponta para a Piloto, e não para o destino final.',
        link: { href: 'https://display.piloto.life', rotulo: 'Conhecer o Display Piloto' },
      },
      {
        label: 'E-mail',
        icon: MessageSquare,
        descricao:
          'A caixa de e-mail dentro do app, com a IA classificando o que chega.',
      },
      {
        label: 'Leitura das mensagens',
        icon: ScanText,
        descricao:
          'A IA lê a mensagem do cliente e diz o que entendeu: o que quer, para quando, quantos, onde. Nada vira pedido sem você aprovar.',
      },
      {
        label: 'Chat',
        icon: MessageCircle,
        descricao:
          'Converse com a IA da Piloto: escolha o modelo, o contexto e acione vários agentes por @menção.',
      },
    ],
  },
  {
    titulo: 'Operação',
    resumo: 'Entregar o combinado',
    recursos: [
      {
        label: 'Marketplace & Estoque',
        icon: Package,
        descricao:
          'Produtos, preços e estoque num lugar só, com vitrine pública e link compartilhável.',
      },
      {
        label: 'Agenda & Reuniões',
        icon: Calendar,
        descricao:
          'Compromissos sincronizados com a Google Agenda e, no mesmo lugar, a gravação com transcrição, resumo e perguntas sobre o que foi dito.',
      },
      {
        label: 'Tarefas & Kanban',
        icon: ClipboardList,
        descricao:
          'Quadros com colunas, prioridades, prazos, comentários, anexos e etiquetas.',
      },
      {
        label: 'Reservas por canal',
        icon: CalendarCheck,
        descricao:
          'Reserva de qualquer origem numa lista só, com o histórico do que mudou em cada uma.',
      },
      {
        label: 'Recursos e capacidade',
        icon: Boxes,
        descricao:
          'O que pode ser reservado e quanto cabe. O mesmo cadastro serve mesa por turno, van por horário, tenda por data e box por dia.',
      },
    ],
  },
  {
    titulo: 'Gestão',
    resumo: 'Ver o todo e o dinheiro',
    recursos: [
      {
        label: 'Dashboard & Relatórios',
        icon: LayoutDashboard,
        descricao:
          'KPIs, faturamento, ocupação e alertas consolidados, com gráficos e ações rápidas.',
      },
      {
        label: 'Financeiro',
        icon: DollarSign,
        descricao:
          'Faturamento, caução, pagamentos, conversão de moeda e repasses das plataformas.',
      },
    ],
  },
];

const AppRecursos = () => {
  return (
    <section className="py-12 sm:py-20 bg-gray-900 text-white" id="recursos">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-sm font-semibold tracking-wide uppercase text-blue-400 mb-3">
            app.piloto.life
          </span>
          <h2 className="text-4xl font-bold mb-6">O que já está no app</h2>
          <p className="text-xl text-gray-300">
            Não é uma lista de promessas: são os 21 módulos que estão no ar hoje,
            agrupados pelo momento do trabalho em que cada um entra. Na
            implantação a gente escolhe junto quais fazem sentido para a sua
            operação. Ninguém opera bem com mais tela do que consegue usar.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-14">
          {GRUPOS.map((grupo) => (
            <div key={grupo.titulo}>
              <div className="flex items-baseline gap-3 mb-6 border-b border-gray-700 pb-3">
                <h3 className="text-2xl font-bold">{grupo.titulo}</h3>
                <span className="text-gray-400">{grupo.resumo}</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grupo.recursos.map((recurso) => {
                  const Icone = recurso.icon;
                  return (
                    <motion.div
                      key={recurso.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.35 }}
                      className="h-full bg-gray-800 border border-gray-700 rounded-xl p-5 sm:p-6 hover:border-blue-500 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-blue-600/20 text-blue-400 rounded-lg p-2 flex-shrink-0">
                          <Icone className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <h4 className="font-semibold leading-tight">
                          {recurso.label}
                        </h4>
                      </div>
                      {recurso.emEvolucao && (
                        <span className="inline-block text-xs font-medium text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-full px-2 py-0.5 mb-3">
                          em evolução
                        </span>
                      )}
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {recurso.descricao}
                      </p>
                      {recurso.link && (
                        <a
                          href={recurso.link.href}
                          className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-blue-400 hover:text-blue-300"
                        >
                          {recurso.link.rotulo}
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="https://app.piloto.life/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-medium transition-colors"
          >
            Criar conta e testar grátis
          </a>
        </div>
      </div>
    </section>
  );
};

export default AppRecursos;
