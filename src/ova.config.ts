export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 2,
  slug: "ova-02-caca-bugs-logica",
  titulo: "Detetive do Erro de Lógica (Caça-Bugs)",
  tituloCurto: "Caça-Bugs",
  subtitulo: "Encontre a linha errada, escolha a correção e explique o bug.",
  disciplina: "Algoritmos e Lógica de Programação",
  disciplinasVinculadas: ["Algoritmos e Lógica de Programação", "Programação"],
  descricao:
    "Desafios com trechos curtos de código em Portugol e Python contendo erros clássicos (sinal invertido, variável não inicializada, laço infinito, condição trocada) para o estudante localizar e corrigir.",
  objetivos: [
    "Identificar erros de lógica comuns em programas curtos.",
    "Diferenciar erro de sintaxe de erro de lógica.",
    "Justificar a correção escolhida com base no comportamento esperado.",
    "Desenvolver hábitos de leitura e depuração de código.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-02-caca-bugs-logica",
}
