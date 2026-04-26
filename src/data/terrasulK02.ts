import type { Obra, Ambiente, Pessoa, EquipeObra, ProjetoArquivo, RenderImagem, UnidadeMedida, CategoriaQuantitativo, ItemQuantitativo, ModeloConstrutivo, EtapaModelo, PassoModelo, FaseCronograma, TarefaCronograma, DiarioObra, AtividadeDiaria, ClimaPeriodo, Ocorrencia, Pendencia, CameraObra } from '../types';

export const OBRA_ID = 'obra_terrasul_k02';
export const OBRA_TESTE_ID = 'obra_teste_demo';
const CRON_BASE_MS = 1745539200000;
const DAY_MS = 86400000;
const day = (d: number) => CRON_BASE_MS + d * DAY_MS;

export const obras: Obra[] = [
  {
    id: OBRA_ID,
    codigo: 'K02',
    nome: 'Residencial Terrasul K02',
    status: 'EM_ANDAMENTO',
    descricao: 'Residencia unifamiliar alto padrao - Condominio Terrasul',
    logradouro: 'Avenida Golfo da California',
    condominio: 'Condominio Terrasul',
    quadra: 'K',
    lote: 'K02',
    bairro: 'Zona Nova',
    cidade: 'Capao da Canoa',
    estado: 'RS',
    areaTerrenoM2: 364.39,
    areaConstruidaAprovadaM2: 194.40,
    taxaOcupacaoPercent: 53.34,
    taxaOcupacaoPermitidaPercent: 55.0,
    indiceAproveitamento: 0.53,
    indiceAproveitamentoPermitido: 1.0,
    numeroPavimentos: 2,
    tipologia: 'Residencial Unifamiliar',
    padraoConstrutivo: 'Alto Padrao',
    observacoes: 'Terreo + Cobertura Tecnica. Projeto arquitetonico revisao 01, emitido em 25/04/2025.',
    syncStatus: 'SYNCED',
  },
  {
    id: OBRA_TESTE_ID,
    codigo: 'TST-01',
    nome: 'Obra Teste - Multiobra Demo',
    status: 'PLANEJAMENTO',
    descricao: 'Obra de demonstracao para testar o fluxo multiobra do aplicativo.',
    logradouro: 'Rua dos Desenvolvedores',
    numero: '100',
    bairro: 'Centro',
    cidade: 'Porto Alegre',
    estado: 'RS',
    cep: '90000-000',
    areaTerrenoM2: 200.0,
    areaConstruidaAprovadaM2: 120.0,
    numeroPavimentos: 1,
    tipologia: 'Residencial Unifamiliar',
    padraoConstrutivo: 'Medio Padrao',
    syncStatus: 'SYNCED',
  }
];

export const ambientes: Ambiente[] = [
  { id: 'amb_living', obraId: OBRA_ID, nome: 'Living', tipo: 'Social', pavimento: 'Terreo', areaM2: 41.77 },
  { id: 'amb_abrigo', obraId: OBRA_ID, nome: 'Abrigo', tipo: 'Garagem', pavimento: 'Terreo', areaM2: 37.39 },
  { id: 'amb_gourmet', obraId: OBRA_ID, nome: 'Gourmet', tipo: 'Social', pavimento: 'Terreo', areaM2: 12.86 },
  { id: 'amb_suite1', obraId: OBRA_ID, nome: 'Suite 1', tipo: 'Intimo', pavimento: 'Terreo', areaM2: 10.72 },
  { id: 'amb_suite3', obraId: OBRA_ID, nome: 'Suite 3', tipo: 'Intimo', pavimento: 'Terreo', areaM2: 10.23 },
  { id: 'amb_suite4', obraId: OBRA_ID, nome: 'Suite 4', tipo: 'Intimo', pavimento: 'Terreo', areaM2: 10.23 },
  { id: 'amb_suite2', obraId: OBRA_ID, nome: 'Suite 2', tipo: 'Intimo', pavimento: 'Terreo', areaM2: 9.40 },
  { id: 'amb_varanda', obraId: OBRA_ID, nome: 'Varanda', tipo: 'Social', pavimento: 'Terreo', areaM2: 6.19 },
  { id: 'amb_circ', obraId: OBRA_ID, nome: 'Circulacao', tipo: 'Circulacao', pavimento: 'Terreo', areaM2: 5.96 },
  { id: 'amb_servico', obraId: OBRA_ID, nome: 'Servico', tipo: 'Servico', pavimento: 'Terreo', areaM2: 5.30 },
  { id: 'amb_banhosuite1', obraId: OBRA_ID, nome: 'Banho Suite 1', tipo: 'Molhado', pavimento: 'Terreo', areaM2: 4.21 },
  { id: 'amb_banhosuite2', obraId: OBRA_ID, nome: 'Banho Suite 2', tipo: 'Molhado', pavimento: 'Terreo', areaM2: 3.87 },
  { id: 'amb_banhosuite3', obraId: OBRA_ID, nome: 'Banho Suite 3', tipo: 'Molhado', pavimento: 'Terreo', areaM2: 3.10 },
  { id: 'amb_banhosuite4', obraId: OBRA_ID, nome: 'Banho Suite 4', tipo: 'Molhado', pavimento: 'Terreo', areaM2: 3.10 },
  { id: 'amb_lavabo', obraId: OBRA_ID, nome: 'Lavabo', tipo: 'Molhado', pavimento: 'Terreo', areaM2: 1.91 },
];

export const pessoas: Pessoa[] = [
  { id: 'pessoa_cesar', nome: 'Cesar Ricardo da Silva Vargas', ativo: true },
  { id: 'pessoa_jonatan', nome: 'Jonatan S. da Silveira', registroProfissional: 'CAU A 74753-0', ativo: true },
  { id: 'pessoa_evandro', nome: 'Evandro Dadda', registroProfissional: 'CREA RS 201500', empresa: 'ED Projetos e Engenharia', email: 'edprojetoseengenharia@hotmail.com', ativo: true },
  { id: 'pessoa_rafaela', nome: 'Rafaela P. Dadda', registroProfissional: 'CAU A294932-6', empresa: 'ED Projetos e Engenharia', ativo: true },
  { id: 'pessoa_rubia', nome: 'Rubia P. Pedrazzi', registroProfissional: 'CAU A294930-0', empresa: 'ED Projetos e Engenharia', ativo: true },
  { id: 'pessoa_felipe', nome: 'Felipe Model', registroProfissional: 'CREA RS 146678', ativo: true },
  { id: 'pessoa_paloma', nome: 'Paloma Dias', empresa: 'Paloma Dias Design Decor', ativo: true },
];

export const equipe: EquipeObra[] = [
  { id: 'eq_cesar', obraId: OBRA_ID, pessoaId: 'pessoa_cesar', funcaoCodigo: 'PROPRIETARIO', funcaoDescricao: 'Proprietario', principal: true, ordem: 1 },
  { id: 'eq_jonatan', obraId: OBRA_ID, pessoaId: 'pessoa_jonatan', funcaoCodigo: 'APROVACAO', funcaoDescricao: 'Aprovacao junto a Prefeitura de Capao da Canoa', principal: true, ordem: 2 },
  { id: 'eq_evandro_rev', obraId: OBRA_ID, pessoaId: 'pessoa_evandro', funcaoCodigo: 'REVISAO', funcaoDescricao: 'Revisao e Responsavel Tecnico - Engenheiro Civil', principal: true, ordem: 3 },
  { id: 'eq_rafaela_rev', obraId: OBRA_ID, pessoaId: 'pessoa_rafaela', funcaoCodigo: 'REVISAO', funcaoDescricao: 'Revisao - Arquiteta', principal: false, ordem: 4 },
  { id: 'eq_rubia_rev', obraId: OBRA_ID, pessoaId: 'pessoa_rubia', funcaoCodigo: 'REVISAO', funcaoDescricao: 'Revisao - Arquiteta', principal: false, ordem: 5 },
  { id: 'eq_felipe', obraId: OBRA_ID, pessoaId: 'pessoa_felipe', funcaoCodigo: 'ACOMPANHAMENTO', funcaoDescricao: 'Acompanhamento de Obra - Engenheiro Civil', principal: true, ordem: 6 },
  { id: 'eq_paloma', obraId: OBRA_ID, pessoaId: 'pessoa_paloma', funcaoCodigo: 'INTERIORES', funcaoDescricao: 'Design de Interiores', principal: true, ordem: 7 },
];

export const documentos: ProjetoArquivo[] = [
  { id: 'arq_arq01', obraId: OBRA_ID, categoria: 'PROJETO', titulo: 'ARQ 01 - Planta Baixa, Cobertura e Tabelas', disciplina: 'Arquitetonico', descricao: 'Planta baixa do terreo, planta de cobertura, tabela de esquadrias e acabamentos', revisao: '01', status: 'EMITIDO' },
  { id: 'arq_arq02', obraId: OBRA_ID, categoria: 'PROJETO', titulo: 'ARQ 02 - Cortes, Fachadas e Detalhes', disciplina: 'Arquitetonico', descricao: 'Cortes longitudinal e transversal, fachadas e detalhes de esquadrias', revisao: '01', status: 'EMITIDO' },
  { id: 'arq_arq03', obraId: OBRA_ID, categoria: 'PROJETO', titulo: 'ARQ 03 - Detalhamento de Paredes', disciplina: 'Arquitetonico', descricao: 'Detalhamento de paredes, especificacoes de revestimentos', revisao: '01', status: 'EMITIDO' },
  { id: 'arq_arq04', obraId: OBRA_ID, categoria: 'PROJETO', titulo: 'ARQ 04 - Paginacao de Pisos e Paredes', disciplina: 'Arquitetonico', descricao: 'Paginacao de porcelanatos e revestimentos ceramicos', revisao: '01', status: 'EMITIDO' },
  { id: 'arq_c01', obraId: OBRA_ID, categoria: 'PROJETO', titulo: 'C01 R04 - Projeto Estrutural', disciplina: 'Estrutural', descricao: 'Projeto estrutural de fundacoes e lajes', revisao: '04', status: 'EMITIDO' },
];

export const renders: RenderImagem[] = [
  { id: 'render_fachada_frente', obraId: OBRA_ID, titulo: 'Fachada Frontal', descricao: 'Render da fachada frontal - Vista da rua', ordem: 1 },
  { id: 'render_fachada_lateral', obraId: OBRA_ID, titulo: 'Fachada Lateral', descricao: 'Render da fachada lateral - Perspectiva', ordem: 2 },
  { id: 'render_living', obraId: OBRA_ID, ambienteId: 'amb_living', titulo: 'Living - Vista Interna', descricao: 'Render do living - area de 41,77 m2', ordem: 3 },
  { id: 'render_gourmet', obraId: OBRA_ID, ambienteId: 'amb_gourmet', titulo: 'Area Gourmet', descricao: 'Render da area gourmet com churrasqueira - 12,86 m2', ordem: 4 },
  { id: 'render_suite_master', obraId: OBRA_ID, ambienteId: 'amb_suite1', titulo: 'Suite Master', descricao: 'Render da suite principal - 10,72 m2', ordem: 5 },
];

export const unidades: UnidadeMedida[] = [
  { id: 'und_m2', codigo: 'm2', descricao: 'Metro quadrado' },
  { id: 'und_m', codigo: 'm', descricao: 'Metro linear' },
  { id: 'und_m3', codigo: 'm3', descricao: 'Metro cubico' },
  { id: 'und_un', codigo: 'un', descricao: 'Unidade' },
  { id: 'und_kg', codigo: 'kg', descricao: 'Quilograma' },
  { id: 'und_pc', codigo: 'pc', descricao: 'Peca' },
  { id: 'und_vb', codigo: 'vb', descricao: 'Verba' },
];

export const categorias: CategoriaQuantitativo[] = [
  { id: 'cat_areas', obraId: OBRA_ID, nome: 'Areas por Ambiente', ordem: 1 },
  { id: 'cat_portas', obraId: OBRA_ID, nome: 'Esquadrias - Portas', ordem: 2 },
  { id: 'cat_janelas', obraId: OBRA_ID, nome: 'Esquadrias - Janelas', ordem: 3 },
  { id: 'cat_box', obraId: OBRA_ID, nome: 'Box de Vidro', ordem: 4 },
  { id: 'cat_revestimentos', obraId: OBRA_ID, nome: 'Revestimentos', ordem: 5 },
  { id: 'cat_pisos', obraId: OBRA_ID, nome: 'Pisos', ordem: 6 },
  { id: 'cat_cobertura', obraId: OBRA_ID, nome: 'Cobertura', ordem: 7 },
  { id: 'cat_fachada', obraId: OBRA_ID, nome: 'Fachada', ordem: 8 },
  { id: 'cat_climatizacao', obraId: OBRA_ID, nome: 'Climatizacao', ordem: 9 },
  { id: 'cat_hidro', obraId: OBRA_ID, nome: 'Pecas Hidrossanitarias', ordem: 10 },
];

export const quantitativos: ItemQuantitativo[] = [
  // Areas por ambiente
  { id: 'qtd_area_0', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_living', descricao: 'Area - Living', unidadeId: 'und_m2', quantidadeProjetada: 41.77, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_1', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_abrigo', descricao: 'Area - Abrigo', unidadeId: 'und_m2', quantidadeProjetada: 37.39, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_2', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_gourmet', descricao: 'Area - Gourmet', unidadeId: 'und_m2', quantidadeProjetada: 12.86, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_3', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_suite1', descricao: 'Area - Suite 1', unidadeId: 'und_m2', quantidadeProjetada: 10.72, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_4', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_suite3', descricao: 'Area - Suite 3', unidadeId: 'und_m2', quantidadeProjetada: 10.23, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_5', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_suite4', descricao: 'Area - Suite 4', unidadeId: 'und_m2', quantidadeProjetada: 10.23, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_6', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_suite2', descricao: 'Area - Suite 2', unidadeId: 'und_m2', quantidadeProjetada: 9.40, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_7', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_varanda', descricao: 'Area - Varanda', unidadeId: 'und_m2', quantidadeProjetada: 6.19, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_8', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_circ', descricao: 'Area - Circulacao', unidadeId: 'und_m2', quantidadeProjetada: 5.96, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_9', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_servico', descricao: 'Area - Servico', unidadeId: 'und_m2', quantidadeProjetada: 5.30, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_10', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_banhosuite1', descricao: 'Area - Banho Suite 1', unidadeId: 'und_m2', quantidadeProjetada: 4.21, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_11', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_banhosuite2', descricao: 'Area - Banho Suite 2', unidadeId: 'und_m2', quantidadeProjetada: 3.87, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_12', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_banhosuite3', descricao: 'Area - Banho Suite 3', unidadeId: 'und_m2', quantidadeProjetada: 3.10, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_13', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_banhosuite4', descricao: 'Area - Banho Suite 4', unidadeId: 'und_m2', quantidadeProjetada: 3.10, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_area_14', obraId: OBRA_ID, categoriaId: 'cat_areas', ambienteId: 'amb_lavabo', descricao: 'Area - Lavabo', unidadeId: 'und_m2', quantidadeProjetada: 1.91, editavelManual: false, syncStatus: 'SYNCED' },
  // Portas
  { id: 'qtd_p_a03', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'A03', descricao: 'Porta A03 80x210 - madeira abrir', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c02', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C02', descricao: 'Porta C02 80x210 - PVC correr', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c03', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C03', descricao: 'Porta C03 70x210 - correr 2 folhas', unidadeId: 'und_un', quantidadeProjetada: 2.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c08', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C08', descricao: 'Porta C08 145x254 - PVC 2 folhas', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c09', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C09', descricao: 'Porta C09 175x214 - PVC 2 folhas', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c27', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C27', descricao: 'Porta C27 160x280 - madeira', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c55', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C55', descricao: 'Porta C55 350x260 - PVC 2 folhas', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c56', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C56', descricao: 'Porta C56 138x214 - PVC 2 folhas', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_c57', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'C57', descricao: 'Porta C57 60x190 - veneziana PVC', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_p02', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'P02', descricao: 'Porta P02 80x210 - PVC abrir', unidadeId: 'und_un', quantidadeProjetada: 6.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_p_p03', obraId: OBRA_ID, categoriaId: 'cat_portas', codigoReferencia: 'P03', descricao: 'Porta P03 70x210 - PVC abrir', unidadeId: 'und_un', quantidadeProjetada: 3.0, editavelManual: false, syncStatus: 'SYNCED' },
  // Janelas
  { id: 'qtd_j_j23', obraId: OBRA_ID, categoriaId: 'cat_janelas', codigoReferencia: 'J23', descricao: 'Janela J23 150x180 - correr + persiana', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_j_j40', obraId: OBRA_ID, categoriaId: 'cat_janelas', codigoReferencia: 'J40', descricao: 'Janela J40 140x56 - correr', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_j_j42', obraId: OBRA_ID, categoriaId: 'cat_janelas', codigoReferencia: 'J42', descricao: 'Janela J42 260x60 - fita 3 folhas', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_j_j43', obraId: OBRA_ID, categoriaId: 'cat_janelas', codigoReferencia: 'J43', descricao: 'Janela J43 60x96 - maxim-ar', unidadeId: 'und_un', quantidadeProjetada: 3.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_j_j47', obraId: OBRA_ID, categoriaId: 'cat_janelas', codigoReferencia: 'J47', descricao: 'Janela J47 35x176 - maxim-ar', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  // Box vidro
  { id: 'qtd_box1', obraId: OBRA_ID, categoriaId: 'cat_box', descricao: 'Box vidro temperado 96x270 cm', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_box2', obraId: OBRA_ID, categoriaId: 'cat_box', descricao: 'Box vidro temperado 135x270 cm', unidadeId: 'und_un', quantidadeProjetada: 3.0, editavelManual: false, syncStatus: 'SYNCED' },
  // Revestimentos
  { id: 'qtd_rev_chapisco', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Chapisco', unidadeId: 'und_m2', quantidadeProjetada: 855.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_emboco', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Emboco', unidadeId: 'und_m2', quantidadeProjetada: 855.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_reboco_ext', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Reboco externo', unidadeId: 'und_m2', quantidadeProjetada: 469.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_reboco_int', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Reboco interno', unidadeId: 'und_m2', quantidadeProjetada: 254.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_pintura_int', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Pintura interna - massa corrida + tinta', unidadeId: 'und_m2', quantidadeProjetada: 254.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_pintura_ext', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Pintura externa - selador + tinta', unidadeId: 'und_m2', quantidadeProjetada: 449.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_ceramica_par', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Revestimento ceramico de paredes', unidadeId: 'und_m2', quantidadeProjetada: 127.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_rev_argamassa', obraId: OBRA_ID, categoriaId: 'cat_revestimentos', descricao: 'Argamassa colante (revestimento)', unidadeId: 'und_m2', quantidadeProjetada: 136.0, editavelManual: false, syncStatus: 'SYNCED' },
  // Pisos
  { id: 'qtd_piso_porc_int', obraId: OBRA_ID, categoriaId: 'cat_pisos', descricao: 'Porcelanato 120x120 acetinado - interno', unidadeId: 'und_m2', quantidadeProjetada: 114.65, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_piso_porc_ext', obraId: OBRA_ID, categoriaId: 'cat_pisos', descricao: 'Porcelanato 120x120 antiderrapante - externo', unidadeId: 'und_m2', quantidadeProjetada: 58.54, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_piso_porc100', obraId: OBRA_ID, categoriaId: 'cat_pisos', descricao: 'Porcelanato 100x100', unidadeId: 'und_m2', quantidadeProjetada: 15.19, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_piso_rampa', obraId: OBRA_ID, categoriaId: 'cat_pisos', descricao: 'Piso rampa veiculos', unidadeId: 'und_m2', quantidadeProjetada: 42.42, editavelManual: false, syncStatus: 'SYNCED' },
  // Cobertura
  { id: 'qtd_telhas', obraId: OBRA_ID, categoriaId: 'cat_cobertura', descricao: 'Telhas CRFS onduladas (5 tamanhos)', unidadeId: 'und_un', quantidadeProjetada: 103.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_calhas', obraId: OBRA_ID, categoriaId: 'cat_cobertura', descricao: 'Calhas (cumeeira e laterais)', unidadeId: 'und_m', quantidadeProjetada: 34.75, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_forro', obraId: OBRA_ID, categoriaId: 'cat_cobertura', descricao: 'Forro de gesso', unidadeId: 'und_m2', quantidadeProjetada: 130.82, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_capa_platibanda', obraId: OBRA_ID, categoriaId: 'cat_cobertura', descricao: 'Capa de platibanda', unidadeId: 'und_m', quantidadeProjetada: 20.19, editavelManual: false, syncStatus: 'SYNCED' },
  // Fachada
  { id: 'qtd_pele_vidro', obraId: OBRA_ID, categoriaId: 'cat_fachada', descricao: 'Pele de vidro - fachada', unidadeId: 'und_m2', quantidadeProjetada: 18.07, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_painel_madeira', obraId: OBRA_ID, categoriaId: 'cat_fachada', descricao: 'Painel madeira / ripado', unidadeId: 'und_m2', quantidadeProjetada: 17.64, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_pedra_fachada', obraId: OBRA_ID, categoriaId: 'cat_fachada', descricao: 'Pedra de acabamento - fachada', unidadeId: 'und_m2', quantidadeProjetada: 5.17, editavelManual: false, syncStatus: 'SYNCED' },
  // Climatizacao
  { id: 'qtd_split_9k', obraId: OBRA_ID, categoriaId: 'cat_climatizacao', descricao: 'Split 9.000 BTU - suites', unidadeId: 'und_un', quantidadeProjetada: 4.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_split_24k', obraId: OBRA_ID, categoriaId: 'cat_climatizacao', descricao: 'Split 24.000 BTU - living / gourmet', unidadeId: 'und_un', quantidadeProjetada: 2.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_tubulacao_cobre', obraId: OBRA_ID, categoriaId: 'cat_climatizacao', descricao: 'Tubulacao de cobre + isolamento termico', unidadeId: 'und_vb', quantidadeProjetada: 1.0, editavelManual: true, syncStatus: 'SYNCED' },
  // Hidro
  { id: 'qtd_chuveiro', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Chuveiro - suites', unidadeId: 'und_un', quantidadeProjetada: 4.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_cuba_banh', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Cuba de banheiro', unidadeId: 'und_un', quantidadeProjetada: 6.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_cuba_dupla', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Cuba dupla - cozinha', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_cuba_gourmet', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Cuba - area gourmet', unidadeId: 'und_un', quantidadeProjetada: 1.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_torneira_banh', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Torneira - banheiro', unidadeId: 'und_un', quantidadeProjetada: 6.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_torneira_coz', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Torneira - cozinha / gourmet', unidadeId: 'und_un', quantidadeProjetada: 2.0, editavelManual: false, syncStatus: 'SYNCED' },
  { id: 'qtd_vaso', obraId: OBRA_ID, categoriaId: 'cat_hidro', descricao: 'Vaso sanitario', unidadeId: 'und_un', quantidadeProjetada: 5.0, editavelManual: false, syncStatus: 'SYNCED' },
];

export const modelosConstrutivos: ModeloConstrutivo[] = [
  { id: 'mc_fundacao', titulo: 'Fundacao', categoria: 'Fundacao', descricao: 'Locacao, escavacao, sapatas/radier e impermeabilizacao' },
  { id: 'mc_estrutura', titulo: 'Estrutura de Concreto', categoria: 'Estrutura', descricao: 'Formas, armacao e concretagem de pilares, vigas e lajes' },
  { id: 'mc_alvenaria', titulo: 'Alvenaria', categoria: 'Alvenaria', descricao: 'Marcacao, elevacao de paredes, vergas e contravergas' },
  { id: 'mc_cobertura', titulo: 'Cobertura', categoria: 'Cobertura', descricao: 'Madeiramento, telhas, calhas e impermeabilizacao' },
  { id: 'mc_hidraulica', titulo: 'Instalacoes Hidraulicas', categoria: 'Instalacoes Hidraulicas', descricao: 'Agua fria, esgoto e drenagem pluvial' },
  { id: 'mc_eletrica', titulo: 'Instalacoes Eletricas', categoria: 'Instalacoes Eletricas', descricao: 'Tubulacao, fiacao, quadros de distribuicao' },
  { id: 'mc_revestimento', titulo: 'Revestimento de Paredes', categoria: 'Revestimento', descricao: 'Chapisco, emboco, reboco e ceramica' },
  { id: 'mc_pisos', titulo: 'Pisos', categoria: 'Pisos', descricao: 'Contrapiso, porcelanato e rejuntamento' },
  { id: 'mc_pintura', titulo: 'Pintura', categoria: 'Pintura', descricao: 'Massa corrida, lixamento, selador e tinta' },
  { id: 'mc_esquadrias', titulo: 'Esquadrias', categoria: 'Esquadrias', descricao: 'Instalacao de portas, janelas e vidros' },
];

export const etapasModelos: EtapaModelo[] = [
  // Fundacao
  { id: 'et_fund_01', modeloId: 'mc_fundacao', titulo: 'Locacao da obra', ordem: 1, criterioAceite: 'Gabarito conferido com planta, diagonais iguais', epiNecessario: 'Capacete, botina' },
  { id: 'et_fund_02', modeloId: 'mc_fundacao', titulo: 'Escavacao', ordem: 2, criterioAceite: 'Profundidade conforme projeto estrutural', epiNecessario: 'Capacete, botina, luva' },
  { id: 'et_fund_03', modeloId: 'mc_fundacao', titulo: 'Execucao sapatas / radier', ordem: 3, criterioAceite: 'Concreto na resistencia especificada, armacao correta' },
  { id: 'et_fund_04', modeloId: 'mc_fundacao', titulo: 'Impermeabilizacao', ordem: 4, criterioAceite: 'Sem pontos de infiltracao apos teste de estanqueidade' },
  // Estrutura
  { id: 'et_est_01', modeloId: 'mc_estrutura', titulo: 'Montagem de formas', ordem: 1, criterioAceite: 'Alinhamento e prumo conferidos', epiNecessario: 'Capacete, oculos, botina' },
  { id: 'et_est_02', modeloId: 'mc_estrutura', titulo: 'Armacao', ordem: 2, criterioAceite: 'Bitola, espacamento e cobrimento de acordo com projeto' },
  { id: 'et_est_03', modeloId: 'mc_estrutura', titulo: 'Concretagem pilares e vigas', ordem: 3, criterioAceite: 'Adensamento correto, sem segregacao' },
  { id: 'et_est_04', modeloId: 'mc_estrutura', titulo: 'Concretagem laje', ordem: 4, criterioAceite: 'Nivelamento e espessura conforme projeto' },
  { id: 'et_est_05', modeloId: 'mc_estrutura', titulo: 'Cura e desforma', ordem: 5, criterioAceite: 'Minimo 7 dias para desforma parcial, 21 dias completa' },
  // Alvenaria
  { id: 'et_alv_01', modeloId: 'mc_alvenaria', titulo: 'Marcacao de alvenaria', ordem: 1, criterioAceite: 'Alinhamento com planta baixa e escantilhao' },
  { id: 'et_alv_02', modeloId: 'mc_alvenaria', titulo: 'Elevacao das paredes', ordem: 2, criterioAceite: 'Prumo e nivel a cada fiada, juntas amarradas' },
  { id: 'et_alv_03', modeloId: 'mc_alvenaria', titulo: 'Vergas e contravergas', ordem: 3, criterioAceite: 'Comprimento = vao + 20 cm de cada lado' },
  // Cobertura
  { id: 'et_cob_01', modeloId: 'mc_cobertura', titulo: 'Madeiramento', ordem: 1, criterioAceite: 'Madeira tratada, caibros e ripas no espacamento correto', epiNecessario: 'Capacete, cinto de seguranca, botina' },
  { id: 'et_cob_02', modeloId: 'mc_cobertura', titulo: 'Instalacao de telhas', ordem: 2, criterioAceite: 'Inclinacao minima conforme fabricante, encaixes corretos' },
  { id: 'et_cob_03', modeloId: 'mc_cobertura', titulo: 'Calhas e rufos', ordem: 3, criterioAceite: 'Caimento minimo 1%, sem empocamento' },
  { id: 'et_cob_04', modeloId: 'mc_cobertura', titulo: 'Impermeabilizacao de laje', ordem: 4, criterioAceite: 'Teste de estanqueidade por 72h' },
  // Hidraulica
  { id: 'et_hid_01', modeloId: 'mc_hidraulica', titulo: 'Passagem de tubulacao agua fria', ordem: 1, criterioAceite: 'Teste de pressao 1,5x a pressao de trabalho' },
  { id: 'et_hid_02', modeloId: 'mc_hidraulica', titulo: 'Passagem de tubulacao de esgoto', ordem: 2, criterioAceite: 'Caimento minimo 2%, sem obstrucao' },
  { id: 'et_hid_03', modeloId: 'mc_hidraulica', titulo: 'Drenagem pluvial', ordem: 3, criterioAceite: 'Ralos, grelhas e tubulacao dimensionados' },
  { id: 'et_hid_04', modeloId: 'mc_hidraulica', titulo: 'Instalacao de loucas e metais', ordem: 4, criterioAceite: 'Sem vazamento, fixacao adequada' },
  // Eletrica
  { id: 'et_ele_01', modeloId: 'mc_eletrica', titulo: 'Eletrodutos e caixas', ordem: 1, criterioAceite: 'Tracado conforme projeto, fixacao e espacamento corretos' },
  { id: 'et_ele_02', modeloId: 'mc_eletrica', titulo: 'Passagem de fios e cabos', ordem: 2, criterioAceite: 'Bitola conforme projeto, identificacao de circuitos' },
  { id: 'et_ele_03', modeloId: 'mc_eletrica', titulo: 'Quadros de distribuicao', ordem: 3, criterioAceite: 'Disjuntores corretos, DPS instalado', epiNecessario: 'EPI eletrico NR-10' },
  { id: 'et_ele_04', modeloId: 'mc_eletrica', titulo: 'Tomadas, interruptores e luminarias', ordem: 4, criterioAceite: 'Teste de funcionamento 100% dos pontos' },
  // Revestimento
  { id: 'et_rev_01', modeloId: 'mc_revestimento', titulo: 'Chapisco', ordem: 1, criterioAceite: 'Cobertura uniforme, aderencia ao substrato' },
  { id: 'et_rev_02', modeloId: 'mc_revestimento', titulo: 'Emboco', ordem: 2, criterioAceite: 'Espessura entre 20-30mm, desempeno liso' },
  { id: 'et_rev_03', modeloId: 'mc_revestimento', titulo: 'Reboco', ordem: 3, criterioAceite: 'Espessura max. 5mm, regularidade <= 3mm/2m' },
  { id: 'et_rev_04', modeloId: 'mc_revestimento', titulo: 'Revestimento ceramico', ordem: 4, criterioAceite: 'Alinhamento, planeza, juntas regulares, sem vazios' },
  // Pisos
  { id: 'et_pis_01', modeloId: 'mc_pisos', titulo: 'Contrapiso', ordem: 1, criterioAceite: 'Espessura minima 4cm, regularidade <= 3mm/2m' },
  { id: 'et_pis_02', modeloId: 'mc_pisos', titulo: 'Assentamento de porcelanato', ordem: 2, criterioAceite: 'Paginacao conforme projeto, planeza e alinhamento' },
  { id: 'et_pis_03', modeloId: 'mc_pisos', titulo: 'Rejuntamento', ordem: 3, criterioAceite: 'Juntas uniformes, sem manchas, cor conforme projeto' },
  // Pintura
  { id: 'et_pint_01', modeloId: 'mc_pintura', titulo: 'Massa corrida', ordem: 1, criterioAceite: 'Superficie lisa, sem ondulacoes' },
  { id: 'et_pint_02', modeloId: 'mc_pintura', titulo: 'Lixamento e preparo', ordem: 2, criterioAceite: 'Superficie uniforme, sem po' },
  { id: 'et_pint_03', modeloId: 'mc_pintura', titulo: 'Selador / fundo', ordem: 3, criterioAceite: 'Aplicacao em 1 demao, cobertura uniforme' },
  { id: 'et_pint_04', modeloId: 'mc_pintura', titulo: 'Tinta - 2 demaos', ordem: 4, criterioAceite: 'Cor uniforme, sem emenda, brilho correto' },
  // Esquadrias
  { id: 'et_esq_01', modeloId: 'mc_esquadrias', titulo: 'Instalacao de portas', ordem: 1, criterioAceite: 'Prumo, nivel e folga periferica de 3mm' },
  { id: 'et_esq_02', modeloId: 'mc_esquadrias', titulo: 'Instalacao de janelas', ordem: 2, criterioAceite: 'Vedacao perfeita, cremona funcionando' },
  { id: 'et_esq_03', modeloId: 'mc_esquadrias', titulo: 'Instalacao de vidros', ordem: 3, criterioAceite: 'Sem estilhacos, peitoril vedado, borracha integra', epiNecessario: 'Luva de couro, oculos' },
];

export const fasesCronograma: FaseCronograma[] = [
  { id: 'f01', obraId: OBRA_ID, nome: 'Servicos Preliminares', ordem: 1, inicioPrevisto: day(0), fimPrevisto: day(10), status: 'CONCLUIDA', syncStatus: 'SYNCED' },
  { id: 'f02', obraId: OBRA_ID, nome: 'Fundacao', ordem: 2, inicioPrevisto: day(10), fimPrevisto: day(30), status: 'CONCLUIDA', syncStatus: 'SYNCED' },
  { id: 'f03', obraId: OBRA_ID, nome: 'Estrutura', ordem: 3, inicioPrevisto: day(30), fimPrevisto: day(55), status: 'EM_ANDAMENTO', syncStatus: 'SYNCED' },
  { id: 'f04', obraId: OBRA_ID, nome: 'Alvenaria', ordem: 4, inicioPrevisto: day(55), fimPrevisto: day(75), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f05', obraId: OBRA_ID, nome: 'Cobertura', ordem: 5, inicioPrevisto: day(75), fimPrevisto: day(90), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f06', obraId: OBRA_ID, nome: 'Instalacoes', ordem: 6, inicioPrevisto: day(90), fimPrevisto: day(120), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f07', obraId: OBRA_ID, nome: 'Revestimento', ordem: 7, inicioPrevisto: day(120), fimPrevisto: day(150), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f08', obraId: OBRA_ID, nome: 'Esquadrias', ordem: 8, inicioPrevisto: day(150), fimPrevisto: day(165), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f09', obraId: OBRA_ID, nome: 'Acabamento', ordem: 9, inicioPrevisto: day(165), fimPrevisto: day(195), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f10', obraId: OBRA_ID, nome: 'Fachada', ordem: 10, inicioPrevisto: day(195), fimPrevisto: day(215), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f11', obraId: OBRA_ID, nome: 'Areas Externas', ordem: 11, inicioPrevisto: day(215), fimPrevisto: day(235), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
  { id: 'f12', obraId: OBRA_ID, nome: 'Limpeza Final e Entrega', ordem: 12, inicioPrevisto: day(235), fimPrevisto: day(245), status: 'NAO_INICIADA', syncStatus: 'SYNCED' },
];

export const tarefasCronograma: TarefaCronograma[] = [
  // Fase 1
  { id: 't01_1', obraId: OBRA_ID, faseId: 'f01', titulo: 'Limpeza e destocamento do terreno', inicioPrevisto: day(0), fimPrevisto: day(3), duracaoPrevistaDias: 3, prioridade: 1, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't01_2', obraId: OBRA_ID, faseId: 'f01', titulo: 'Montagem de tapume e portao de obra', inicioPrevisto: day(2), fimPrevisto: day(4), duracaoPrevistaDias: 2, prioridade: 2, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't01_3', obraId: OBRA_ID, faseId: 'f01', titulo: 'Instalacoes provisorias (agua, luz e sanitarios)', inicioPrevisto: day(3), fimPrevisto: day(7), duracaoPrevistaDias: 4, prioridade: 3, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't01_4', obraId: OBRA_ID, faseId: 'f01', titulo: 'Locacao da obra com gabarito de madeira', inicioPrevisto: day(7), fimPrevisto: day(10), duracaoPrevistaDias: 3, prioridade: 4, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  // Fase 2
  { id: 't02_1', obraId: OBRA_ID, faseId: 'f02', titulo: 'Escavacao mecanica e manual das sapatas', inicioPrevisto: day(10), fimPrevisto: day(15), duracaoPrevistaDias: 5, prioridade: 1, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't02_2', obraId: OBRA_ID, faseId: 'f02', titulo: 'Execucao de formas e armacao das sapatas', inicioPrevisto: day(15), fimPrevisto: day(20), duracaoPrevistaDias: 5, prioridade: 2, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't02_3', obraId: OBRA_ID, faseId: 'f02', titulo: 'Concretagem de sapatas e radier', inicioPrevisto: day(20), fimPrevisto: day(23), duracaoPrevistaDias: 3, prioridade: 3, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't02_4', obraId: OBRA_ID, faseId: 'f02', titulo: 'Cura do concreto - fundacao', inicioPrevisto: day(23), fimPrevisto: day(28), duracaoPrevistaDias: 5, prioridade: 4, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't02_5', obraId: OBRA_ID, faseId: 'f02', titulo: 'Impermeabilizacao da fundacao e baldrame', inicioPrevisto: day(28), fimPrevisto: day(30), duracaoPrevistaDias: 2, prioridade: 5, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  // Fase 3
  { id: 't03_1', obraId: OBRA_ID, faseId: 'f03', titulo: 'Pilares do terreo - formas e armacao', inicioPrevisto: day(30), fimPrevisto: day(37), duracaoPrevistaDias: 7, prioridade: 1, status: 'CONCLUIDA', progressoPercent: 100, syncStatus: 'SYNCED' },
  { id: 't03_2', obraId: OBRA_ID, faseId: 'f03', titulo: 'Concretagem de pilares e vigas do terreo', inicioPrevisto: day(37), fimPrevisto: day(40), duracaoPrevistaDias: 3, prioridade: 2, status: 'EM_ANDAMENTO', progressoPercent: 60, syncStatus: 'SYNCED' },
  { id: 't03_3', obraId: OBRA_ID, faseId: 'f03', titulo: 'Escoramento e forma de laje do terreo', inicioPrevisto: day(40), fimPrevisto: day(48), duracaoPrevistaDias: 8, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't03_4', obraId: OBRA_ID, faseId: 'f03', titulo: 'Concretagem de laje e cura estrutural', inicioPrevisto: day(48), fimPrevisto: day(55), duracaoPrevistaDias: 7, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  // Fase 4-12 (simplified)
  { id: 't04_1', obraId: OBRA_ID, faseId: 'f04', titulo: 'Marcacao de alvenaria no contrapiso', inicioPrevisto: day(55), fimPrevisto: day(57), duracaoPrevistaDias: 2, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't04_2', obraId: OBRA_ID, faseId: 'f04', titulo: 'Elevacao de paredes externas e divisorias', inicioPrevisto: day(57), fimPrevisto: day(67), duracaoPrevistaDias: 10, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't04_3', obraId: OBRA_ID, faseId: 'f04', titulo: 'Vergas e contravergas de concreto', inicioPrevisto: day(65), fimPrevisto: day(71), duracaoPrevistaDias: 6, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't04_4', obraId: OBRA_ID, faseId: 'f04', titulo: 'Alvenaria de vedacao interna - 2 nivel', inicioPrevisto: day(68), fimPrevisto: day(75), duracaoPrevistaDias: 7, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't05_1', obraId: OBRA_ID, faseId: 'f05', titulo: 'Madeiramento e estrutura de telhado', inicioPrevisto: day(75), fimPrevisto: day(80), duracaoPrevistaDias: 5, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't05_2', obraId: OBRA_ID, faseId: 'f05', titulo: 'Instalacao de telhas CRFS (5 tamanhos)', inicioPrevisto: day(80), fimPrevisto: day(84), duracaoPrevistaDias: 4, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't05_3', obraId: OBRA_ID, faseId: 'f05', titulo: 'Calhas, rufos e cumeeira', inicioPrevisto: day(84), fimPrevisto: day(87), duracaoPrevistaDias: 3, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't05_4', obraId: OBRA_ID, faseId: 'f05', titulo: 'Impermeabilizacao de laje de cobertura', inicioPrevisto: day(85), fimPrevisto: day(90), duracaoPrevistaDias: 5, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't06_1', obraId: OBRA_ID, faseId: 'f06', titulo: 'Hidraulica - tubulacao agua fria, esgoto e pluvial', inicioPrevisto: day(90), fimPrevisto: day(100), duracaoPrevistaDias: 10, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't06_2', obraId: OBRA_ID, faseId: 'f06', titulo: 'Eletrica - eletrodutos, caixas e passes', inicioPrevisto: day(90), fimPrevisto: day(98), duracaoPrevistaDias: 8, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't06_3', obraId: OBRA_ID, faseId: 'f06', titulo: 'Eletrica - fiacao, quadros e DPS', inicioPrevisto: day(98), fimPrevisto: day(106), duracaoPrevistaDias: 8, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't06_4', obraId: OBRA_ID, faseId: 'f06', titulo: 'Tubulacao de gas e climatizacao', inicioPrevisto: day(100), fimPrevisto: day(110), duracaoPrevistaDias: 10, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't07_1', obraId: OBRA_ID, faseId: 'f07', titulo: 'Chapisco interno e externo', inicioPrevisto: day(120), fimPrevisto: day(125), duracaoPrevistaDias: 5, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't07_2', obraId: OBRA_ID, faseId: 'f07', titulo: 'Emboco de paredes', inicioPrevisto: day(125), fimPrevisto: day(132), duracaoPrevistaDias: 7, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't07_3', obraId: OBRA_ID, faseId: 'f07', titulo: 'Reboco interno e externo', inicioPrevisto: day(132), fimPrevisto: day(140), duracaoPrevistaDias: 8, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't07_4', obraId: OBRA_ID, faseId: 'f07', titulo: 'Contrapiso e regularizacao de pisos', inicioPrevisto: day(125), fimPrevisto: day(135), duracaoPrevistaDias: 10, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't08_1', obraId: OBRA_ID, faseId: 'f08', titulo: 'Instalacao de portas internas (madeira e PVC)', inicioPrevisto: day(150), fimPrevisto: day(155), duracaoPrevistaDias: 5, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't08_2', obraId: OBRA_ID, faseId: 'f08', titulo: 'Instalacao de janelas e esquadrias de aluminio', inicioPrevisto: day(153), fimPrevisto: day(159), duracaoPrevistaDias: 6, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't08_3', obraId: OBRA_ID, faseId: 'f08', titulo: 'Instalacao de vidros e pele de vidro interna', inicioPrevisto: day(159), fimPrevisto: day(165), duracaoPrevistaDias: 6, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't09_1', obraId: OBRA_ID, faseId: 'f09', titulo: 'Assentamento de porcelanato e ceramica', inicioPrevisto: day(165), fimPrevisto: day(175), duracaoPrevistaDias: 10, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't09_2', obraId: OBRA_ID, faseId: 'f09', titulo: 'Pintura interna - massa corrida, selador e tinta', inicioPrevisto: day(168), fimPrevisto: day(178), duracaoPrevistaDias: 10, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't09_3', obraId: OBRA_ID, faseId: 'f09', titulo: 'Forro de gesso - salas e quartos', inicioPrevisto: day(178), fimPrevisto: day(183), duracaoPrevistaDias: 5, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't09_4', obraId: OBRA_ID, faseId: 'f09', titulo: 'Instalacao de loucas sanitarias e metais', inicioPrevisto: day(175), fimPrevisto: day(182), duracaoPrevistaDias: 7, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't09_5', obraId: OBRA_ID, faseId: 'f09', titulo: 'Bancadas, nichos e mobiliario fixo', inicioPrevisto: day(182), fimPrevisto: day(188), duracaoPrevistaDias: 6, prioridade: 5, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't10_1', obraId: OBRA_ID, faseId: 'f10', titulo: 'Painel de madeira e ripado - fachada frontal', inicioPrevisto: day(195), fimPrevisto: day(202), duracaoPrevistaDias: 7, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't10_2', obraId: OBRA_ID, faseId: 'f10', titulo: 'Pele de vidro - fachada frontal e lateral', inicioPrevisto: day(200), fimPrevisto: day(206), duracaoPrevistaDias: 6, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't10_3', obraId: OBRA_ID, faseId: 'f10', titulo: 'Pedra e acabamento externo de fachada', inicioPrevisto: day(202), fimPrevisto: day(207), duracaoPrevistaDias: 5, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't10_4', obraId: OBRA_ID, faseId: 'f10', titulo: 'Pintura externa - selador, textura e tinta', inicioPrevisto: day(207), fimPrevisto: day(215), duracaoPrevistaDias: 8, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't11_1', obraId: OBRA_ID, faseId: 'f11', titulo: 'Piso da garagem e contrapiso externo', inicioPrevisto: day(215), fimPrevisto: day(222), duracaoPrevistaDias: 7, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't11_2', obraId: OBRA_ID, faseId: 'f11', titulo: 'Rampa de veiculos - piso e acabamento', inicioPrevisto: day(218), fimPrevisto: day(223), duracaoPrevistaDias: 5, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't11_3', obraId: OBRA_ID, faseId: 'f11', titulo: 'Area gourmet, churrasqueira e varanda', inicioPrevisto: day(220), fimPrevisto: day(228), duracaoPrevistaDias: 8, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't11_4', obraId: OBRA_ID, faseId: 'f11', titulo: 'Paisagismo e arborizacao', inicioPrevisto: day(228), fimPrevisto: day(235), duracaoPrevistaDias: 7, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't12_1', obraId: OBRA_ID, faseId: 'f12', titulo: 'Limpeza grossa - remocao de entulhos e residuos', inicioPrevisto: day(235), fimPrevisto: day(237), duracaoPrevistaDias: 2, prioridade: 1, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't12_2', obraId: OBRA_ID, faseId: 'f12', titulo: 'Limpeza fina - vidros, pisos e superficies', inicioPrevisto: day(237), fimPrevisto: day(240), duracaoPrevistaDias: 3, prioridade: 2, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't12_3', obraId: OBRA_ID, faseId: 'f12', titulo: 'Vistoria final e punch list com proprietario', inicioPrevisto: day(240), fimPrevisto: day(242), duracaoPrevistaDias: 2, prioridade: 3, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
  { id: 't12_4', obraId: OBRA_ID, faseId: 'f12', titulo: 'Entrega oficial das chaves', inicioPrevisto: day(242), fimPrevisto: day(243), duracaoPrevistaDias: 1, prioridade: 4, status: 'NAO_INICIADA', progressoPercent: 0, syncStatus: 'SYNCED' },
];

const DIA1 = 1745539200000;
const DIA2 = 1745539200000 + 86400000;

export const diarios: DiarioObra[] = [
  {
    id: 'diario_k02_01',
    obraId: OBRA_ID,
    dataReferencia: DIA1,
    maoDeObraTotal: 8,
    resumoExecutado: 'Execucao de locacao da obra com gabarito de madeira. Instalacao de tapume frontal e lateral concluida. Gerador de energia instalado e testado. Reuniao com engenheiro responsavel para alinhamento do cronograma inicial.',
    impedimentos: 'Acesso lateral bloqueado por obras do condominio. Equipe aguardou 2h para liberacao.',
    observacoesGerais: 'Proprietario visitou a obra as 14h. Material para fundacao previsto para amanha.',
    climaResumo: 'SOL/SOL/NUB',
    createdByUsuarioId: 'pessoa_felipe',
    syncStatus: 'SYNCED',
  },
  {
    id: 'diario_k02_02',
    obraId: OBRA_ID,
    dataReferencia: DIA2,
    maoDeObraTotal: 6,
    resumoExecutado: 'Inicio da escavacao mecanica para sapatas e baldrame. Foram escavados 60% dos pontos de fundacao previstos. Servico de limpeza do terreno com retirada de entulho e material organico.',
    impedimentos: undefined,
    observacoesGerais: 'Topografo presente ate 10h para finalizacao do levantamento. Proximo diario: concluir escavacao e inicio das formas.',
    climaResumo: 'SOL/SOL/SOL',
    createdByUsuarioId: 'pessoa_felipe',
    syncStatus: 'SYNCED',
  },
];

export const atividades: AtividadeDiaria[] = [
  { id: 'atv_k02_01_01', diarioId: 'diario_k02_01', descricao: 'Montagem de gabarito e locacao dos eixos da obra', syncStatus: 'SYNCED' },
  { id: 'atv_k02_01_02', diarioId: 'diario_k02_01', descricao: 'Instalacao de tapume frontal (24 ml) e portao de acesso', syncStatus: 'SYNCED' },
  { id: 'atv_k02_01_03', diarioId: 'diario_k02_01', descricao: 'Ligacao provisoria de energia e instalacao do gerador', syncStatus: 'SYNCED' },
  { id: 'atv_k02_01_04', diarioId: 'diario_k02_01', descricao: 'Verificacao de cotas e diagonais do terreno com teodolito', syncStatus: 'SYNCED' },
  { id: 'atv_k02_02_01', diarioId: 'diario_k02_02', descricao: 'Escavacao mecanica - retro 6h de uso, 60% dos pontos de fundacao', syncStatus: 'SYNCED' },
  { id: 'atv_k02_02_02', diarioId: 'diario_k02_02', descricao: 'Retirada de entulho e material organico - 3 caminhoes', syncStatus: 'SYNCED' },
  { id: 'atv_k02_02_03', diarioId: 'diario_k02_02', descricao: 'Levantamento topografico de cotas de fundo das sapatas', syncStatus: 'SYNCED' },
];

export const climaPeriodos: ClimaPeriodo[] = [
  { id: 'clima_k02_01_m', diarioId: 'diario_k02_01', periodo: 'MANHA', condicao: 'SOL' },
  { id: 'clima_k02_01_t', diarioId: 'diario_k02_01', periodo: 'TARDE', condicao: 'SOL' },
  { id: 'clima_k02_01_n', diarioId: 'diario_k02_01', periodo: 'NOITE', condicao: 'NUBLADO' },
  { id: 'clima_k02_02_m', diarioId: 'diario_k02_02', periodo: 'MANHA', condicao: 'SOL' },
  { id: 'clima_k02_02_t', diarioId: 'diario_k02_02', periodo: 'TARDE', condicao: 'SOL' },
  { id: 'clima_k02_02_n', diarioId: 'diario_k02_02', periodo: 'NOITE', condicao: 'SOL' },
];

export const ocorrencias: Ocorrencia[] = [
  {
    id: 'oc_k02_01',
    obraId: OBRA_ID,
    diarioId: 'diario_k02_01',
    tipo: 'SEGURANCA',
    titulo: 'Falta de EPI - operarios sem capacete durante locacao',
    descricao: 'Observado 3 operarios trabalhando sem capacete durante a montagem do gabarito. Situacao corrigida imediatamente. Sera feito treinamento de seguranca amanha pela manha.',
    criticidade: 'ALTA',
    status: 'EM_TRATAMENTO',
    responsavelUsuarioId: 'pessoa_felipe',
    syncStatus: 'SYNCED',
    createdAt: DIA1,
  },
];

export const pendencias: Pendencia[] = [
  {
    id: 'pend_k02_01',
    obraId: OBRA_ID,
    titulo: 'Pedido de aco para fundacao - aguardando NF',
    descricao: 'Confirmacao do pedido de aco CA-50 e CA-60 para armacao das sapatas. Fornecedor: Aco Certo RS. NF ainda nao chegou para liberacao de pagamento.',
    status: 'ABERTA',
    prioridade: 'ALTA',
    responsavelUsuarioId: 'pessoa_admin',
    syncStatus: 'SYNCED',
    createdAt: DIA1,
  },
];

export const cameras: CameraObra[] = [
  { id: 'cam_k02_01', obraId: OBRA_ID, nome: 'Camera 01 - Portao/Acesso Principal', fabricante: 'Intelbras', modelo: 'VHD 1220 B Full Color G7', tipoIntegracao: 'RTSP', ipOuHost: '192.168.1.200', porta: 554, rtspPath: '/cam/realmonitor?channel=1&subtype=0', canal: 1, appExterno: 'INTELBRAS_ISIC_LITE', localInstalacao: 'Portao/Acesso Principal', ativa: true, syncStatus: 'SYNCED' },
  { id: 'cam_k02_02', obraId: OBRA_ID, nome: 'Camera 02 - Almoxarifado/Materiais', fabricante: 'Intelbras', modelo: 'VHD 1220 B Full Color G7', tipoIntegracao: 'RTSP', ipOuHost: '192.168.1.200', porta: 554, rtspPath: '/cam/realmonitor?channel=2&subtype=0', canal: 2, appExterno: 'INTELBRAS_ISIC_LITE', localInstalacao: 'Almoxarifado/Materiais', ativa: true, syncStatus: 'SYNCED' },
  { id: 'cam_k02_03', obraId: OBRA_ID, nome: 'Camera 03 - Frente/Lateral', fabricante: 'Intelbras', modelo: 'VHD 1220 B Full Color G7', tipoIntegracao: 'RTSP', ipOuHost: '192.168.1.200', porta: 554, rtspPath: '/cam/realmonitor?channel=3&subtype=0', canal: 3, appExterno: 'INTELBRAS_ISIC_LITE', localInstalacao: 'Frente/Lateral', ativa: true, syncStatus: 'SYNCED' },
  { id: 'cam_k02_04', obraId: OBRA_ID, nome: 'Camera 04 - Fundos/Circulacao', fabricante: 'Intelbras', modelo: 'VHD 1220 B Full Color G7', tipoIntegracao: 'RTSP', ipOuHost: '192.168.1.200', porta: 554, rtspPath: '/cam/realmonitor?channel=4&subtype=0', canal: 4, appExterno: 'INTELBRAS_ISIC_LITE', localInstalacao: 'Fundos/Circulacao', ativa: true, syncStatus: 'SYNCED' },
];
