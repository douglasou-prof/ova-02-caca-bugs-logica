import { useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bug,
  Check,
  Code2,
  Eye,
  Lightbulb,
  ScanSearch,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import { DESAFIOS, type Desafio, type Opcao } from './data/challenges'

type FeedbackState = {
  status: 'correct' | 'wrong' | 'info'
  title: string
  texto: ReactNode
}

const TOTAL = DESAFIOS.length
const PONTOS_POR_ACERTO = 10

function notaDaLinha(desafio: Desafio, linha: number): string {
  return (
    desafio.notas[linha] ??
    'Esta linha está correta: ela não é a causa do comportamento estranho do programa. Observe com atenção as condições (se, enquanto) e as atribuições (<- ou =).'
  )
}

export default function App() {
  const [indice, setIndice] = useState(0)
  const [resolvidos, setResolvidos] = useState<string[]>([])
  const [linhaClicada, setLinhaClicada] = useState<number | null>(null)
  const [opcaoErradaId, setOpcaoErradaId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const desafio = DESAFIOS[indice]
  const resolvido = resolvidos.includes(desafio.id)
  const pontuacao = resolvidos.length * PONTOS_POR_ACERTO
  const acertouLinha = linhaClicada === desafio.linhaErrada
  const mostrarOpcoes = acertouLinha && !resolvido
  const todosResolvidos = resolvidos.length === TOTAL

  const irPara = (novoIndice: number) => {
    setIndice(novoIndice)
    setLinhaClicada(null)
    setOpcaoErradaId(null)
    setFeedback(null)
  }

  const selecionarLinha = (linha: number) => {
    setLinhaClicada(linha)

    if (resolvido) {
      setFeedback({
        status: 'info',
        title: `Linha ${linha}`,
        texto: `${notaDaLinha(desafio, linha)} Você já encontrou o bug deste desafio: revise as opções e a explicação ao lado.`,
      })
      return
    }

    if (linha === desafio.linhaErrada) {
      setFeedback({
        status: 'info',
        title: `Você está investigando a linha ${linha}`,
        texto: 'Essa linha tem um problema de lógica. Escolha abaixo a correção que faz o programa funcionar como o enunciado pede.',
      })
      setOpcaoErradaId(null)
      return
    }

    setFeedback({
      status: 'wrong',
      title: `A linha ${linha} está correta`,
      texto: `${notaDaLinha(desafio, linha)} Clique em outra linha para continuar a investigação.`,
    })
  }

  const responder = (opcao: Opcao) => {
    if (resolvido) return

    if (opcao.correta) {
      setResolvidos((atual) => (atual.includes(desafio.id) ? atual : [...atual, desafio.id]))
      setOpcaoErradaId(null)
      setFeedback({
        status: 'correct',
        title: `Bug corrigido! +${PONTOS_POR_ACERTO} pontos`,
        texto: (
          <>
            <p>{opcao.explicacao}</p>
            <p className="mt-2 text-[13px] font-semibold">
              Leia a explicação completa no quadro "Correção certa", logo abaixo.
            </p>
          </>
        ),
      })
      return
    }

    setOpcaoErradaId(opcao.id)
    setFeedback({
      status: 'wrong',
      title: 'Essa correção não resolve o problema',
      texto: (
        <>
          <p>{opcao.explicacao}</p>
          <p className="mt-1">Releia o código com calma e tente outra opção. Você não perde pontos por errar aqui.</p>
        </>
      ),
    })
  }

  const reiniciar = () => {
    setIndice(0)
    setResolvidos([])
    setLinhaClicada(null)
    setOpcaoErradaId(null)
    setFeedback(null)
  }

  const passoAtual = resolvido ? 3 : mostrarOpcoes ? 2 : 1

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <Bug size={14} aria-hidden="true" /> Bloco B · Depuração de código
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.titulo}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Seja o detetive: encontre a linha com erro de lógica, escolha a correção e entenda o porquê. O programa
            até executa, mas o resultado está errado — e é isso que você vai caçar.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={pontuacao} total={TOTAL * PONTOS_POR_ACERTO} />
          <span className="chip bg-slate-100 text-slate-700">
            <Check size={13} aria-hidden="true" /> Resolvidos: {resolvidos.length}/{TOTAL}
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Escolher desafio">
        {DESAFIOS.map((item, i) => {
          const ativo = i === indice
          const feito = resolvidos.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => irPara(i)}
              aria-current={ativo ? 'step' : undefined}
              aria-label={`Desafio ${i + 1}: ${item.titulo}${feito ? ' (resolvido)' : ''}`}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                ativo
                  ? 'bg-brand-600 text-white shadow-lift'
                  : feito
                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {feito ? <Check size={12} aria-hidden="true" /> : <span aria-hidden="true">{i + 1}.</span>}
              <span className={ativo ? '' : 'hidden sm:inline'}>{item.titulo}</span>
            </button>
          )
        })}
      </div>

      {todosResolvidos ? (
        <div className="mb-4 animate-pop rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-4">
          <p className="flex items-center gap-2 text-base font-black text-amber-900">
            <Trophy size={20} aria-hidden="true" /> Investigação completa: {TOTAL * PONTOS_POR_ACERTO} pontos!
          </p>
          <p className="mt-1 text-sm text-amber-900/80">
            Você encontrou os seis bugs. Agora tente explicar cada um em voz alta, sem olhar a resposta — é assim que a
            leitura de código vira hábito.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <SectionTitle
              icon={<Code2 size={18} />}
              title={`Desafio ${indice + 1} de ${TOTAL} · ${desafio.titulo}`}
              hint={`Linguagem: ${desafio.linguagem} · ${desafio.linhas.length} linhas`}
            />
            <span className="chip bg-slate-900 text-slate-100">
              <ScanSearch size={13} aria-hidden="true" /> Clique na linha suspeita
            </span>
          </div>

          <p className="mb-3 rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-900">
            <strong>O que o programa deveria fazer:</strong> {desafio.enunciado}
          </p>

          <div className="overflow-x-auto rounded-2xl bg-slate-900 p-2 shadow-lift">
            <ol className="min-w-max py-1" aria-label={`Código em ${desafio.linguagem}`}>
              {desafio.linhas.map((linha, i) => {
                const numero = i + 1
                const ativa = linhaClicada === numero
                const revelada = resolvido && numero === desafio.linhaErrada
                return (
                  <li key={numero}>
                    <button
                      type="button"
                      onClick={() => selecionarLinha(numero)}
                      aria-label={`Linha ${numero}: ${linha}`}
                      aria-pressed={ativa}
                      className={`flex w-full items-center gap-3 rounded-md px-2 py-1 text-left font-mono text-[12.5px] leading-relaxed transition sm:text-[13.5px] ${
                        revelada
                          ? 'bg-rose-500/25 text-rose-50 ring-1 ring-rose-400/60'
                          : ativa
                            ? 'bg-brand-500/25 text-white ring-1 ring-brand-300/70'
                            : 'text-slate-100 hover:bg-white/10'
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 select-none text-right text-[11px] ${
                          revelada ? 'font-black text-rose-200' : ativa ? 'font-black text-brand-200' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      >
                        {numero}
                      </span>
                      <span className="w-3 shrink-0" aria-hidden="true">
                        {revelada ? (
                          <Bug size={12} className="text-rose-300" />
                        ) : ativa ? (
                          <Eye size={12} className="text-brand-200" />
                        ) : null}
                      </span>
                      <span className="whitespace-pre">{linha.length > 0 ? linha : ' '}</span>
                      <span className="sr-only">{revelada ? 'bug aqui' : ativa ? 'em análise' : ''}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          <p className="mt-2 text-[11px] font-semibold text-slate-500">
            Dica de leitura: use Tab para percorrer as linhas e Enter para investigar. Em {desafio.linguagem},{' '}
            {desafio.linguagem === 'Python' ? 'a indentação faz parte da lógica.' : 'a atribuição é feita com <- e não com =.'}
          </p>

          <div className="mt-4">
            <Progress value={resolvidos.length} max={TOTAL} label="Desafios resolvidos" />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <GhostButton onClick={() => irPara(Math.max(0, indice - 1))} disabled={indice === 0}>
              <ArrowLeft size={16} aria-hidden="true" /> Anterior
            </GhostButton>
            <PrimaryButton onClick={() => irPara(Math.min(TOTAL - 1, indice + 1))} disabled={indice === TOTAL - 1}>
              Próximo desafio <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>
            <span className="ml-auto text-xs font-bold text-slate-500">
              {resolvido ? 'Desafio concluído' : 'Ainda não resolvido'}
            </span>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <SectionTitle
              icon={<Sparkles size={18} />}
              title="Caderno do detetive"
              hint="Três etapas para fechar o caso"
            />

            <ol className="mb-3 grid grid-cols-3 gap-2 text-center">
              {['Ache a linha', 'Escolha a correção', 'Entenda o bug'].map((rotulo, i) => {
                const numero = i + 1
                const ativo = passoAtual === numero
                const concluido = passoAtual > numero
                return (
                  <li
                    key={rotulo}
                    className={`rounded-xl px-1 py-2 text-[11px] font-bold leading-tight ${
                      concluido
                        ? 'bg-emerald-50 text-emerald-800'
                        : ativo
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <span className="block text-sm font-black">{concluido ? 'OK' : numero}</span>
                    {rotulo}
                  </li>
                )
              })}
            </ol>

            {feedback ? (
              <div className="mb-3">
                <Feedback status={feedback.status} title={feedback.title}>
                  {feedback.texto}
                </Feedback>
              </div>
            ) : (
              <div className="mb-3">
                <Feedback status="info" title="Comece pela linha">
                  Leia o código e clique na linha que você acha que contém o erro de lógica. Linhas corretas vão
                  receber uma explicação; a linha errada abre as opções de correção.
                </Feedback>
              </div>
            )}

            {mostrarOpcoes ? (
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Qual correção resolve o bug da linha {desafio.linhaErrada}?
                </p>
                <ul className="space-y-2" aria-label="Opções de correção">
                  {desafio.opcoes.map((opcao, i) => {
                    const errada = opcaoErradaId === opcao.id
                    return (
                      <li key={opcao.id}>
                        <button
                          type="button"
                          onClick={() => responder(opcao)}
                          aria-label={`Opção ${String.fromCharCode(65 + i)}: ${opcao.texto}`}
                          className={`flex w-full items-start gap-2 rounded-xl border-2 p-2.5 text-left transition hover:-translate-y-0.5 hover:shadow-soft ${
                            errada
                              ? 'animate-shake border-rose-300 bg-rose-50'
                              : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[11px] font-black ${
                              errada ? 'bg-rose-500 text-white' : 'bg-brand-100 text-brand-700'
                            }`}
                            aria-hidden="true"
                          >
                            {String.fromCharCode(65 + i)}
                          </span>
                          <code className="font-mono text-[12px] font-semibold leading-snug text-slate-800">
                            {opcao.texto}
                          </code>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : null}

            {resolvido ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <p className="flex items-center gap-2 text-sm font-black text-emerald-900">
                  <Check size={16} aria-hidden="true" /> Correção certa
                </p>
                <code className="mt-2 block rounded-lg bg-white p-2 font-mono text-[12px] font-bold text-emerald-900">
                  {desafio.opcoes.find((opcao) => opcao.correta)?.texto}
                </code>
                <p className="mt-2 text-xs leading-relaxed text-emerald-900/90">{desafio.explicacaoGeral}</p>
              </div>
            ) : null}

            <div className="mt-3 grid grid-cols-2 gap-2">
              <StatBox label="Desafio" value={`${indice + 1} / ${TOTAL}`} />
              <StatBox label="Pontos" value={`${pontuacao} / ${TOTAL * PONTOS_POR_ACERTO}`} tone="good" />
            </div>
          </Card>

          <Card>
            <SectionTitle icon={<Lightbulb size={18} />} title="Dica do detetive" hint="Sem entregar a resposta" />
            <Hint>
              {desafio.linguagem === 'Portugol'
                ? 'Em Portugol, pergunte-se: a condição do se está na direção certa? A variável já recebeu valor antes de ser usada? O acumulador está somando ou só copiando?'
                : 'Em Python, observe: a condição do while aproxima o contador da parada? O if usa and ou or? A comparação inclui o valor do limite (>=)?'}
            </Hint>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Erro de sintaxe impede o programa de rodar (falta um parêntese, por exemplo). Erro de lógica deixa o
              programa rodar, mas com resultado errado. Todos os desafios daqui são de lógica — por isso é preciso
              simular o que o computador faria, linha por linha.
            </p>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
