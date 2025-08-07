import React from 'react';
import { CourseTopic } from './types';
import { TargetIcon, RocketIcon, FilterIcon, ShieldIcon, AnchorIcon, HandshakeIcon } from './components/Icons';

export const COURSE_DATA: CourseTopic[] = [
  {
    id: 1,
    icon: <TargetIcon className="w-8 h-8" />,
    title: 'INTRODUÇÃO - A MENTALIDADE CORRETA',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>A verdade nua e crua: O sucesso de qualquer campanha de marketing é uma via de mão dupla. De nada adianta a melhor estratégia de anúncios do mundo se a recepção e o atendimento ao cliente na ponta final forem fracos. Este guia existe para garantir que a sua parte da ponte seja tão forte quanto a nossa.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: '"Nosso Trabalho vs. o Seu Trabalho":',
          description: <p>Nós, da Epic Digital, nos comprometemos a construir uma ponte de alta tecnologia para trazer pessoas interessadas até a porta do seu negócio. O seu trabalho é recebê-las na porta com agilidade e guiá-las para dentro com maestria. A parceria só triunfa quando ambos os lados operam com excelência.</p>,
        },
        {
          title: '"A Regra de Ouro: Velocidade é Dinheiro":',
          description: <p>Entenda isto: um lead gerado online tem uma validade curtíssima. Estudos mostram que contatar um lead nos primeiros 5 minutos pode aumentar a chance de conversão em até 9 vezes. Cada hora que passa é uma oportunidade que morre.</p>,
        },
      ]
    }
  },
  {
    id: 2,
    icon: <RocketIcon className="w-8 h-8" />,
    title: 'O PROTOCOLO DE ATAQUE IMEDIATO (As Primeiras 48 Horas)',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>A verdade nua e crua: um lead do Instagram tem o tempo de atenção de um peixinho dourado. Se você não o contatar em 5 minutos, ele já esqueceu quem você é. Achar que uma ligação é "inconveniente" é mentalidade de amador. Um profissional entende que as pessoas estão ocupadas. Sua persistência não é chatice, é a demonstração do seu profissionalismo. É aqui que você se diferencia de 99% da concorrência preguiçosa.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: 'PASSO 1: O CONTATO IMEDIATO (Os Primeiros 5 Minutos)',
          description: <p>Envie UMA destas mensagens no WhatsApp.</p>,
          scripts: [
            { label: 'Script A (Direto)', content: 'Olá, [Nome do Lead]! Sobre o seu interesse em [Produto/Serviço], qual sua principal dúvida neste momento?' },
            { label: 'Script B (Curiosidade)', content: '[Nome do Lead], vi seu interesse aqui. Antes de te passar qualquer informação, preciso te fazer uma pergunta rápida para saber se realmente consigo te ajudar. Podemos?' }
          ]
        },
        {
          title: 'PASSO 2: A RECONEXÃO (4 Horas Depois, se não houver resposta)',
          description: <p>Envie esta mensagem curta.</p>,
          scripts: [
            { label: 'Script (Reconexão Informal)', content: 'Ainda por aí, [Nome do Lead]?' }
          ]
        },
        {
          title: 'PASSO 3: A LIGAÇÃO TELEFÔNICA (Dia Seguinte, se não houver resposta)',
          description: <p>Pegue o telefone e ligue.</p>,
          scripts: [
            { label: 'Script (Ligação Profissional)', content: 'Oi, [Nome do Lead], tudo bem? Aqui é o [Seu Nome] da [Sua Empresa]. Te mandei um zap ontem sobre seu interesse em [Produto/Serviço], mas imagino que na correria você não tenha visto. Te ligo rapidinho só pra entender uma coisa: o que te chamou mais a atenção no nosso anúncio?' }
          ]
        },
        {
          title: 'PASSO 4: A ORGANIZAÇÃO (Após 48h sem contato)',
          description: <p>Mova o contato para uma lista chamada "Hibernação". Esqueça-o no dia a dia e foque nos novos leads.</p>,
        }
      ]
    }
  },
  {
    id: 3,
    icon: <FilterIcon className="w-8 h-8" />,
    title: 'QUALIFICAÇÃO - SEPARANDO CURIOSOS DE COMPRADORES',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>Seu tempo é seu ativo mais valioso. Um vendedor profissional não é um "apresentador de produtos"; ele é um "detetive de negócios". Sua missão é descobrir rapidamente se a pessoa do outro lado da linha tem um problema real que o seu produto pode resolver e se ela tem condições de pagar por ele. Qualificar não é ser arrogante, é ser eficiente.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: '1. Descubra a DOR:',
          scripts: [
            { label: 'Script A (Consultor)', content: '[Nome do Lead], para eu não perder seu tempo, me conta: qual o principal problema que você está tentando resolver ao procurar por [seu produto/serviço]?' },
            { label: 'Script B (Direto)', content: '[Nome do Lead], me diz aí, o que te fez clicar no anúncio e procurar por isso hoje? O que não está funcionando como deveria para você?' }
          ]
        },
        {
          title: '2. Meça a URGÊNCIA:',
          scripts: [
            { label: 'Script A (Escala)', content: 'Entendi. E numa escala de 0 a 10, onde 10 é "preciso resolver isso para ontem", qual o seu nível de urgência?' },
            { label: 'Script B (Foco no Tempo)', content: 'Certo. E você tem algum prazo em mente para ter isso resolvido, ou é um projeto mais para o futuro?' }
          ]
        },
        {
          title: '3. Verifique as CONDIÇÕES:',
          scripts: [
            { label: 'Script A (Faixa de Valor)', content: 'Para eu te apresentar a solução certa, nossos projetos para resolver problemas como o seu ficam na faixa de X a Y reais. Este é um investimento que faz sentido para você neste momento?' },
            { label: 'Script B (Ancoragem)', content: 'Só para alinharmos, o tipo de solução que resolve de vez [a DOR que ele mencionou] exige um investimento. Você já tem um orçamento separado para isso?' }
          ]
        }
      ]
    }
  },
  {
    id: 4,
    icon: <ShieldIcon className="w-8 h-8" />,
    title: 'OBJEÇÕES - TRANSFORMANDO "NÃO" EM "COMO?"',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>Uma objeção não é uma rejeição. É um pedido de mais informações. O amador ouve "vou pensar" e desliga. O profissional ouve "vou pensar" e entende que o cliente está dizendo: "Você ainda não me convenceu". Sua função não é discutir, é esclarecer.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: 'OBJEÇÃO #1: "Vou pensar" / "Preciso analisar."',
          scripts: [
            { label: 'Script A (Diagnóstico)', content: 'Claro, [Nome do Lead]. Geralmente, quando ouço isso, é por uma de duas razões: ou o valor não pareceu justo, ou ainda há alguma dúvida sobre como isso vai funcionar para você. Para eu te ajudar, qual dessas duas razões pesa mais agora?' },
            { label: 'Script B (Auxílio)', content: 'Com certeza. E para te ajudar a organizar os pensamentos, qual foi o ponto mais forte da nossa conversa até agora? E qual ponto ainda não ficou 100% claro?' }
          ]
        },
        {
          title: 'OBJEÇÃO #2: "Está caro."',
          scripts: [
            { label: 'Script A (Isolamento)', content: 'Eu entendo. Deixa eu te perguntar com transparência: se a questão do preço não existisse, este seria o serviço que você escolheria para resolver seu problema?' },
            { label: 'Script B (Custo x Benefício)', content: 'Compreendo. Mas pensando no problema de [a DOR que ele mencionou], quanto está custando para você *não* resolver isso hoje?' }
          ]
        }
      ]
    }
  },
  {
    id: 5,
    icon: <AnchorIcon className="w-8 h-8" />,
    title: 'A ÂNCORA DE VALOR E O TESTE DE TEMPERATURA (O Elo Perdido)',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>Só porque você respondeu a uma objeção, não significa que o cliente está emocionalmente pronto para comprar. Antes de pedir o dinheiro, você precisa fazer o cliente visualizar o sucesso e garantir que não há mais dúvidas ocultas.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: '1. A Âncora de Valor (Pintando o Futuro):',
          scripts: [
            { label: 'Script A (Projeção)', content: '[Nome do Lead], excelente. Agora que esclarecemos isso, imagine daqui a 3 meses, com [seu serviço] funcionando. Você não terá mais o problema de [a DOR] e, em vez disso, estará [o resultado que ele busca]. É esse o cenário que estamos construindo juntos, certo?' },
            { label: 'Script B (Contraste)', content: 'Perfeito. Então, estamos de acordo que continuar na situação atual, com [a DOR], não é uma opção, e que o caminho para chegar em [o objetivo] é através desta solução. Faz sentido para você?' }
          ]
        },
        {
          title: '2. O Teste de Temperatura (A Última Verificação):',
          scripts: [
            { label: 'Script A (Escala)', content: 'Ótimo. E numa escala de 0 a 10, onde 10 é "estou pronto para começar", em que ponto você se sente agora?' },
            { label: 'Script B (Porta Aberta)', content: 'Legal. Antes de falarmos dos próximos passos práticos, existe mais alguma dúvida, por menor que seja, que eu possa esclarecer para você ter 100% de segurança na sua decisão?' }
          ]
        }
      ]
    }
  },
  {
    id: 6,
    icon: <HandshakeIcon className="w-8 h-8" />,
    title: 'O FECHAMENTO - A ARTE DE PEDIR A VENDA',
    mindset: {
      title: 'A Mentalidade (O "Porquê"):',
      content: <p>A venda não vai acontecer por mágica. Você precisa pedir. Ser claro sobre o próximo passo não é insistência, é profissionalismo. Você está guiando o cliente para a solução que ele já concordou que precisa.</p>,
    },
    action: {
      title: 'A Ação (O "O Quê"):',
      items: [
        {
          title: 'O Script de Fechamento:',
          scripts: [
            { label: 'Script A (Resumo)', content: '[Nome do Lead], então, recapitulando: você precisa resolver [a DOR], e vimos que [seu serviço] faz exatamente isso. O próximo passo para começarmos é [ação clara: o pagamento/contrato]. Podemos seguir com isso?' },
            { label: 'Script B (Alternativa)', content: 'Excelente. Então, para começarmos, podemos iniciar com o plano [Plano A] ou o [Plano B]. Qual dos dois faz mais sentido para você hoje?' }
          ],
          description: <p className="mt-4 text-sm text-gray-600 italic">A Regra de Ouro: Depois de fazer a pergunta de fechamento, cale a boca. A primeira pessoa a falar, perde o controle.</p>
        }
      ]
    }
  }
];