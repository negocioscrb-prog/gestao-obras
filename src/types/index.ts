export type ObraStatus = 'PLANEJAMENTO' | 'EM_ANDAMENTO' | 'PAUSADA' | 'CONCLUIDA' | 'CANCELADA';
export type TarefaStatus = 'NAO_INICIADA' | 'EM_ANDAMENTO' | 'CONCLUIDA' | 'ATRASADA' | 'CANCELADA';
export type OcorrenciaStatus = 'ABERTA' | 'EM_TRATAMENTO' | 'RESOLVIDA' | 'CANCELADA';
export type PendenciaStatus = 'ABERTA' | 'EM_ANDAMENTO' | 'RESOLVIDA' | 'CANCELADA';
export type SyncStatus = 'PENDING' | 'SYNCED' | 'CONFLICT' | 'ERROR';

export interface Obra {
  id: string;
  codigo: string;
  nome: string;
  status: ObraStatus;
  descricao?: string;
  logradouro?: string;
  numero?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  condominio?: string;
  quadra?: string;
  lote?: string;
  areaTerrenoM2?: number;
  areaConstruidaAprovadaM2?: number;
  taxaOcupacaoPercent?: number;
  taxaOcupacaoPermitidaPercent?: number;
  indiceAproveitamento?: number;
  indiceAproveitamentoPermitido?: number;
  numeroPavimentos?: number;
  tipologia?: string;
  padraoConstrutivo?: string;
  observacoes?: string;
  createdAt?: number;
  updatedAt?: number;
  syncStatus?: SyncStatus;
}

export interface Ambiente {
  id: string;
  obraId: string;
  nome: string;
  tipo: string;
  pavimento: string;
  areaM2: number;
}

export interface Pessoa {
  id: string;
  nome: string;
  empresa?: string;
  registroProfissional?: string;
  email?: string;
  ativo: boolean;
}

export interface EquipeObra {
  id: string;
  obraId: string;
  pessoaId: string;
  funcaoCodigo: string;
  funcaoDescricao: string;
  principal: boolean;
  ordem: number;
  pessoa?: Pessoa;
}

export interface ProjetoArquivo {
  id: string;
  obraId: string;
  categoria: string;
  titulo: string;
  disciplina: string;
  descricao: string;
  revisao: string;
  status: string;
  arquivoLocalUri?: string;
}

export interface RenderImagem {
  id: string;
  obraId: string;
  ambienteId?: string;
  titulo: string;
  descricao: string;
  ordem: number;
  imagemUri?: string;
}

export interface UnidadeMedida {
  id: string;
  codigo: string;
  descricao: string;
}

export interface CategoriaQuantitativo {
  id: string;
  obraId: string;
  nome: string;
  ordem: number;
}

export interface ItemQuantitativo {
  id: string;
  obraId: string;
  categoriaId: string;
  ambienteId?: string;
  codigoReferencia?: string;
  descricao: string;
  unidadeId: string;
  quantidadeProjetada: number;
  quantidadeExecutada?: number;
  editavelManual: boolean;
  syncStatus?: SyncStatus;
  unidade?: UnidadeMedida;
  categoria?: CategoriaQuantitativo;
}

export interface ModeloConstrutivo {
  id: string;
  titulo: string;
  categoria: string;
  descricao: string;
  etapas?: EtapaModelo[];
}

export interface EtapaModelo {
  id: string;
  modeloId: string;
  titulo: string;
  ordem: number;
  criterioAceite?: string;
  epiNecessario?: string;
  passos?: PassoModelo[];
}

export interface PassoModelo {
  id: string;
  etapaModeloId: string;
  ordem: number;
  instrucao: string;
  checkObrigatorio?: boolean;
  referenciaTecnica?: string;
  epiNecessario?: string;
}

export interface FaseCronograma {
  id: string;
  obraId: string;
  nome: string;
  ordem: number;
  inicioPrevisto: number;
  fimPrevisto: number;
  inicioReal?: number;
  fimReal?: number;
  status: TarefaStatus;
  syncStatus?: SyncStatus;
  tarefas?: TarefaCronograma[];
}

export interface TarefaCronograma {
  id: string;
  obraId: string;
  faseId: string;
  titulo: string;
  descricao?: string;
  inicioPrevisto: number;
  fimPrevisto: number;
  inicioReal?: number;
  fimReal?: number;
  duracaoPrevistaDias: number;
  prioridade: number;
  responsavelId?: string;
  status: TarefaStatus;
  progressoPercent?: number;
  syncStatus?: SyncStatus;
}

export interface DiarioObra {
  id: string;
  obraId: string;
  dataReferencia: number;
  maoDeObraTotal: number;
  resumoExecutado: string;
  impedimentos?: string;
  observacoesGerais?: string;
  climaResumo?: string;
  createdByUsuarioId?: string;
  syncStatus?: SyncStatus;
  atividades?: AtividadeDiaria[];
  climaPeriodos?: ClimaPeriodo[];
}

export interface AtividadeDiaria {
  id: string;
  diarioId: string;
  descricao: string;
  syncStatus?: SyncStatus;
}

export interface ClimaPeriodo {
  id: string;
  diarioId: string;
  periodo: 'MANHA' | 'TARDE' | 'NOITE';
  condicao: 'SOL' | 'NUBLADO' | 'CHUVA' | 'VENTO' | 'NEBLINA';
}

export interface Ocorrencia {
  id: string;
  obraId: string;
  diarioId?: string;
  tipo: string;
  titulo: string;
  descricao: string;
  criticidade: 'BAIXA' | 'MEDIA' | 'ALTA' | 'CRITICA';
  status: OcorrenciaStatus;
  responsavelUsuarioId?: string;
  syncStatus?: SyncStatus;
  createdAt?: number;
}

export interface Pendencia {
  id: string;
  obraId: string;
  titulo: string;
  descricao: string;
  status: PendenciaStatus;
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA' | 'CRITICA';
  responsavelUsuarioId?: string;
  prazo?: number;
  syncStatus?: SyncStatus;
  createdAt?: number;
}

export interface CameraObra {
  id: string;
  obraId: string;
  nome: string;
  fabricante?: string;
  modelo?: string;
  tipoIntegracao: 'RTSP' | 'HLS' | 'WEBRTC';
  ipOuHost: string;
  porta: number;
  rtspPath?: string;
  canal?: number;
  appExterno?: string;
  localInstalacao?: string;
  ativa: boolean;
  syncStatus?: SyncStatus;
}

export interface User {
  id: string;
  nome: string;
  email: string;
  perfil: 'ADMIN' | 'ENGENHEIRO' | 'PROPRIETARIO' | 'VIEWER';
}
