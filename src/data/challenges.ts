export type Linguagem = 'Portugol' | 'Python'

export type Opcao = {
  id: string
  texto: string
  correta: boolean
  explicacao: string
}

export type Desafio = {
  id: string
  titulo: string
  linguagem: Linguagem
  enunciado: string
  linhas: string[]
  /** Número da linha com o erro (1-based). */
  linhaErrada: number
  opcoes: Opcao[]
  explicacaoGeral: string
  /** Observações didáticas de linhas que NÃO contêm o erro. */
  notas: Record<number, string>
}

export const DESAFIOS: Desafio[] = [
  {
    id: 'media-aprovacao',
    titulo: 'A média que aprova quem foi mal',
    linguagem: 'Portugol',
    enunciado:
      'O programa lê duas notas, calcula a média e deve escrever "Aprovado" quando a média for 7 ou mais. Na prática, ele aprova justamente quem ficou abaixo de 7.',
    linhas: [
      'algoritmo "Media"',
      'var nota1, nota2, media: real',
      'inicio',
      '   leia(nota1, nota2)',
      '   media <- (nota1 + nota2) / 2',
      '   se media < 7 entao',
      '      escreva("Aprovado")',
      '   senao',
      '      escreva("Reprovado")',
      'fim',
    ],
    linhaErrada: 6,
    opcoes: [
      {
        id: 'a',
        texto: 'se media >= 7 entao',
        correta: true,
        explicacao:
          'Isso mesmo. A mensagem "Aprovado" está no ramo do entao, que só executa quando a condição é verdadeira. Logo, a condição precisa ser verdadeira para quem tem média 7 ou mais: media >= 7.',
      },
      {
        id: 'b',
        texto: 'se media <= 7 entao',
        correta: false,
        explicacao:
          'O sinal continua invertido: com <=, quem tirou 5 ou 6 ainda entra no ramo "Aprovado", e quem tirou exatamente 7 também. Só trocamos um sinal por outro parecido.',
      },
      {
        id: 'c',
        texto: 'se media > 10 entao',
        correta: false,
        explicacao:
          'Agora ninguém seria aprovado, porque a média máxima é 10. A condição ficou impossível de acontecer.',
      },
      {
        id: 'd',
        texto: 'se nota1 > 7 entao',
        correta: false,
        explicacao:
          'A decisão deve usar a média das duas notas, e não uma nota isolada. Um aluno com 10 e 0 tem média 5, mas seria aprovado pela nota1.',
      },
    ],
    explicacaoGeral:
      'Este é um erro de lógica, não de sintaxe: o programa roda sem travar, mas o resultado está errado porque o sinal da comparação foi invertido. Regra de ouro: pergunte "quando esta condição deve ser verdadeira?". Se "Aprovado" aparece quando a condição é verdadeira, ela deve representar a aprovação. E lembre do detalhe do limite: com >=, a média exatamente 7 também aprova.',
    notas: {
      1: 'O cabeçalho só dá nome ao algoritmo. Nenhum comando é executado aqui.',
      2: 'As três variáveis são declaradas antes de qualquer uso. Até a média está declarada.',
      3: 'inicio apenas marca onde o programa começa a executar.',
      4: 'A leitura das duas notas está na ordem correta da declaração.',
      5: 'A média está correta: os parênteses garantem que a soma acontece antes da divisão. Sem eles, seria nota1 + (nota2 / 2).',
      7: 'Esta mensagem pertence ao ramo verdadeiro do se. O problema é a condição que leva até ela.',
      8: 'senao abre o caminho alternativo, executado quando a condição é falsa.',
      9: 'A mensagem do ramo falso está coerente com a ideia de reprovação.',
      10: 'fim encerra o algoritmo.',
    },
  },
  {
    id: 'contador-regressivo',
    titulo: 'O laço que nunca termina',
    linguagem: 'Python',
    enunciado:
      'O programa deveria somar os números de 1 a 5 usando um while e mostrar 15 no final. Ele fica travado para sempre.',
    linhas: [
      'contador = 1',
      'total = 0',
      'while contador <= 5:',
      '    total = total + contador',
      '    contador = contador - 1',
      'print("Total:", total)',
    ],
    linhaErrada: 5,
    opcoes: [
      {
        id: 'a',
        texto: 'contador = contador + 1',
        correta: true,
        explicacao:
          'Exato. A cada volta o contador precisa crescer para, em algum momento, ficar maior que 5 e encerrar o while. Somando 1, o laço soma 1+2+3+4+5 e termina com 15.',
      },
      {
        id: 'b',
        texto: 'contador = 1',
        correta: false,
        explicacao:
          'Essa linha devolve o contador para 1 em todas as voltas. Ele nunca passa de 1, a condição continua verdadeira e o laço segue infinito.',
      },
      {
        id: 'c',
        texto: 'total = total + 1',
        correta: false,
        explicacao:
          'Aqui você mexe no total, e não no contador. O contador continua caindo (1, 0, -1, ...), então o laço nunca termina.',
      },
      {
        id: 'd',
        texto: 'contador = total + 1',
        correta: false,
        explicacao:
          'O contador passa a depender do total e cresce rápido demais. O laço até termina, mas soma valores errados: o resultado seria 7, não 15.',
      },
    ],
    explicacaoGeral:
      'Todo laço while precisa de três peças: um valor inicial (contador = 1), uma condição de parada (contador <= 5) e uma atualização que aproxime o contador dessa parada (contador = contador + 1). Se a atualização afasta o contador da condição, o laço nunca termina — o famoso loop infinito. Uma dica de leitura: "quem muda dentro do laço? Em que direção?"',
    notas: {
      1: 'O contador começa em 1, como manda o padrão do laço.',
      2: 'O acumulador começa em 0. Esse valor inicial é essencial para somar corretamente.',
      3: 'A condição do while está certa: continua enquanto o contador for até 5.',
      4: 'A soma está correta: total recebe o valor antigo mais o contador atual.',
      6: 'O print está fora do laço (sem indentação), então só aparece quando o laço terminar.',
    },
  },
  {
    id: 'desconto-sem-calculo',
    titulo: 'O desconto que nunca existiu',
    linguagem: 'Portugol',
    enunciado:
      'O programa deve ler o preço de um produto, calcular 10% de desconto e mostrar o valor final. O total aparece errado (às vezes com um número absurdo).',
    linhas: [
      'algoritmo "Desconto"',
      'var preco, desconto, total: real',
      'inicio',
      '   leia(preco)',
      '   total <- preco - desconto',
      '   desconto <- preco * 0.10',
      '   escreva("Total: ", total)',
      'fim',
    ],
    linhaErrada: 5,
    opcoes: [
      {
        id: 'a',
        texto: 'Calcular o desconto antes: desconto <- preco * 0.10 e depois total <- preco - desconto',
        correta: true,
        explicacao:
          'Perfeito. O total depende do desconto, então o desconto precisa ser calculado primeiro. Trocando a ordem das duas linhas, total usa um valor já conhecido.',
      },
      {
        id: 'b',
        texto: 'total <- preco - 10',
        correta: false,
        explicacao:
          'Agora o desconto é sempre R$ 10, independentemente do preço. Um produto de R$ 20 teria 50% de desconto e um de R$ 500 teria 2%.',
      },
      {
        id: 'c',
        texto: 'total <- preco + desconto',
        correta: false,
        explicacao:
          'A conta somaria o desconto ao preço: o cliente pagaria mais caro do que o valor da etiqueta.',
      },
      {
        id: 'd',
        texto: 'desconto <- 0 logo depois da declaração das variáveis',
        correta: false,
        explicacao:
          'Isso evita o "lixo" inicial, mas zera o desconto para sempre: o total seria o preço cheio, sem nenhum abatimento.',
      },
    ],
    explicacaoGeral:
      'Variável declarada não é variável com valor. Em Portugol, uma variável real ainda sem atribuição pode guardar um valor desconhecido (o famoso "lixo de memória"). Por isso a regra é: só use uma variável depois de atribuir um valor a ela. A ordem das instruções é parte da lógica: primeiro calcule as dependências, depois use o resultado.',
    notas: {
      1: 'O cabeçalho identifica o algoritmo.',
      2: 'As três variáveis estão declaradas. Declarar não é o mesmo que atribuir valor.',
      3: 'inicio marca o começo da execução.',
      4: 'A leitura do preço está correta e acontece antes de qualquer conta com ele.',
      6: 'O cálculo de 10% está correto: preco * 0.10. O problema é ele acontecer tarde demais.',
      7: 'O escreva está correto, mas mostra o total que foi calculado com um desconto desconhecido.',
      8: 'fim encerra o algoritmo.',
    },
  },
  {
    id: 'maiores-de-idade',
    titulo: 'Quem tem 18 anos não é maior de idade?',
    linguagem: 'Python',
    enunciado:
      'A lista idades = [15, 18, 21, 17, 19] tem três pessoas com 18 anos ou mais. O programa deveria mostrar 3, mas mostra 2.',
    linhas: [
      'idades = [15, 18, 21, 17, 19]',
      'maiores = 0',
      'for idade in idades:',
      '    if idade > 18:',
      '        maiores = maiores + 1',
      'print("Maiores de idade:", maiores)',
    ],
    linhaErrada: 4,
    opcoes: [
      {
        id: 'a',
        texto: 'if idade >= 18:',
        correta: true,
        explicacao:
          'Isso. No Brasil, maior de idade é quem tem 18 anos ou mais. O sinal >= inclui o 18, e o programa passa a contar 18, 19 e 21 — total 3.',
      },
      {
        id: 'b',
        texto: 'if idade <= 18:',
        correta: false,
        explicacao:
          'Agora o programa contaria 15, 18 e 17: três pessoas, mas pelo motivo errado. Ele passou a contar menores de idade.',
      },
      {
        id: 'c',
        texto: 'if idade != 18:',
        correta: false,
        explicacao:
          'Isso conta todas as idades diferentes de 18 (15, 21, 17 e 19), inclusive as crianças. A pergunta deixou de ser "é maior de idade?".',
      },
      {
        id: 'd',
        texto: 'if maiores > 18:',
        correta: false,
        explicacao:
          'Aqui comparamos o contador com 18, e não a idade. O contador começa em 0 e nunca entra no if, então o resultado seria 0.',
      },
    ],
    explicacaoGeral:
      'Erros de fronteira (ou "off-by-one") acontecem quando o limite é tratado com o sinal errado. Antes de escolher entre > e >=, teste mentalmente o valor exato do limite: "a idade 18 deve entrar na contagem?". Se a resposta for sim, use >=. Faça o mesmo teste com notas, preços e índices de vetores.',
    notas: {
      1: 'A lista está correta e tem 5 idades, sendo três maiores ou iguais a 18.',
      2: 'O contador começa em 0 antes do laço. Isso está certo.',
      3: 'O for percorre a lista inteira, uma idade por vez.',
      5: 'O incremento está correto: soma 1 apenas quando a condição do if é verdadeira.',
      6: 'O print está fora do laço e mostra o contador no final.',
    },
  },
  {
    id: 'acumulador-sobrescrito',
    titulo: 'A soma que só guarda o último número',
    linguagem: 'Portugol',
    enunciado:
      'O programa lê cinco números inteiros e deveria mostrar a soma de todos eles. Se o usuário digita 1, 2, 3, 4 e 5, o esperado é 15 — mas aparece 5.',
    linhas: [
      'algoritmo "SomaCinco"',
      'var i, numero, soma: inteiro',
      'inicio',
      '   soma <- 0',
      '   para i de 1 ate 5 faca',
      '      leia(numero)',
      '      soma <- numero',
      '   fimpara',
      '   escreva("Soma: ", soma)',
      'fim',
    ],
    linhaErrada: 7,
    opcoes: [
      {
        id: 'a',
        texto: 'soma <- soma + numero',
        correta: true,
        explicacao:
          'Isso. O acumulador guarda o que já foi somado e recebe o novo número por cima: 0+1, 1+2, 3+3, 6+4, 10+5 = 15. Sem o "soma +", o valor anterior é jogado fora a cada volta.',
      },
      {
        id: 'b',
        texto: 'soma <- soma + 1',
        correta: false,
        explicacao:
          'Assim você conta quantas voltas o laço deu: no final, soma valeria 5, independentemente dos números digitados.',
      },
      {
        id: 'c',
        texto: 'soma <- numero + 1',
        correta: false,
        explicacao:
          'Continua sobrescrevendo o acumulador. No fim, soma guardaria o último número lido mais 1 (6), e não a soma de todos.',
      },
      {
        id: 'd',
        texto: 'soma <- soma',
        correta: false,
        explicacao:
          'A linha não muda nada: soma ficaria 0 para sempre, porque nada é somado a ela.',
      },
    ],
    explicacaoGeral:
      'Um acumulador precisa aparecer dos dois lados da atribuição: soma <- soma + numero. À direita, o valor antigo é lido; à esquerda, o novo valor é gravado. Sem o "soma +", a atribuição funciona como uma simples cópia (soma <- numero) e cada volta apaga o trabalho anterior. O mesmo padrão vale para contadores (contador <- contador + 1) e produtos (produto <- produto * numero).',
    notas: {
      1: 'O cabeçalho só nomeia o algoritmo.',
      2: 'i, numero e soma são declarados como inteiros antes do uso.',
      3: 'inicio marca o começo da execução.',
      4: 'soma começa em 0. Esse é o valor inicial correto de um acumulador de somas.',
      5: 'O laço repete exatamente 5 vezes, de 1 até 5.',
      6: 'A leitura está correta: cada volta lê um número novo.',
      8: 'fimpara fecha o bloco do laço.',
      9: 'O escreva mostra o valor final de soma. O problema está no que foi guardado durante o laço.',
      10: 'fim encerra o algoritmo.',
    },
  },
  {
    id: 'aprovacao-com-ou',
    titulo: 'Aprovação com frequência baixa',
    linguagem: 'Python',
    enunciado:
      'Um aluno é aprovado quando tem nota maior ou igual a 6 E frequência maior ou igual a 75%. Com 2 de nota e 90% de presença, o programa escreve "Aprovado".',
    linhas: [
      'nota = float(input("Nota: "))',
      'frequencia = float(input("Frequencia (%): "))',
      'if nota >= 6 or frequencia >= 75:',
      '    print("Aprovado")',
      'else:',
      '    print("Recuperacao")',
    ],
    linhaErrada: 3,
    opcoes: [
      {
        id: 'a',
        texto: 'if nota >= 6 and frequencia >= 75:',
        correta: true,
        explicacao:
          'Isso. O "e" (and) exige que as duas condições sejam verdadeiras: o aluno só é aprovado quando tem a nota mínima e a presença mínima.',
      },
      {
        id: 'b',
        texto: 'if nota >= 6 or frequencia < 75:',
        correta: false,
        explicacao:
          'Ficou pior: continua aprovando quem tem nota baixa (por causa do ou) e ainda aprova quem tem pouca presença.',
      },
      {
        id: 'c',
        texto: 'if nota >= 6:',
        correta: false,
        explicacao:
          'A nota é verificada, mas a frequência é ignorada. Um aluno que faltou quase o semestre inteiro seria aprovado só pela nota.',
      },
      {
        id: 'd',
        texto: 'if nota > 6 and frequencia > 75:',
        correta: false,
        explicacao:
          'O "e" está certo, mas os sinais estritos excluem quem tirou exatamente 6 ou tem exatamente 75%: esses alunos seriam reprovados mesmo cumprindo o mínimo.',
      },
    ],
    explicacaoGeral:
      'O operador ou (or) é generoso demais: basta uma condição verdadeira para o bloco executar. O e (and) é exigente: precisa das duas. Regra prática para requisitos que devem acontecer juntos ("nota boa E presença suficiente"), use and. Para alternativas ("pix OU cartão"), use or. E sempre teste os valores de fronteira, como 6 e 75%.',
    notas: {
      1: 'A leitura da nota está correta: float permite valores como 7.5.',
      2: 'A leitura da frequência também está certa.',
      4: 'A mensagem de aprovação está no ramo verdadeiro do if.',
      5: 'else cobre todos os casos em que a condição é falsa.',
      6: 'A mensagem de recuperação está coerente com a ideia de não aprovação.',
    },
  },
]
