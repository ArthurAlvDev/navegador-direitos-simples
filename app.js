export const BENEFITS = [
  {
    id: 'bpc-loas',
    name: 'BPC / LOAS (Benefício de Prestação Continuada)',
    summary: 'Um salário mínimo por mês para idosos (65+) ou pessoas com deficiência de baixa renda.',
    maxPerCapitaRatio: 0.25,
    requiresCadUnico: true,
    docs: ['CPF de todos da casa', 'RG ou certidão', 'Inscrição no CadÚnico', 'Laudo médico (se pessoa com deficiência)'],
    where: 'CRAS mais próximo ou aplicativo Meu INSS'
  },
  {
    id: 'bolsa-familia',
    name: 'Bolsa Família',
    summary: 'Transferência de renda mensal para famílias em situação de pobreza ou extrema pobreza.',
    maxPerCapitaRatio: 0.144,
    requiresCadUnico: true,
    docs: ['CPF e RG do responsável', 'Comprovante de residência', 'Carteira de vacinação (crianças)', 'Frequência escolar'],
    where: 'CRAS do município (CadÚnico)'
  },
  {
    id: 'tarifa-social',
    name: 'Tarifa Social de Energia Elétrica',
    summary: 'Desconto de até 65% na conta de luz para famílias inscritas no CadÚnico.',
    maxPerCapitaRatio: 0.5,
    requiresCadUnico: true,
    docs: ['NIS / CadÚnico atualizado', 'CPF e RG', 'Última conta de luz'],
    where: 'Automático pelo CadÚnico ou atendimento da distribuidora de energia'
  },
  {
    id: 'id-jovem',
    name: 'ID Jovem',
    summary: 'Meia-entrada em eventos e passagens interestaduais gratuitas ou com desconto para jovens de 15 a 29 anos.',
    maxPerCapitaRatio: 0.5,
    requiresCadUnico: true,
    docs: ['NIS ativo', 'Documento com foto'],
    where: 'Site ou app oficial ID Jovem'
  }
];

export function evaluateEligibility({ familyIncome, familyMembers, hasCadUnico, minWage = 1518 }) {
  if (!Number.isFinite(familyIncome) || familyIncome < 0 || !Number.isFinite(familyMembers) || familyMembers < 1) {
    throw new Error('Renda e número de pessoas inválidos');
  }
  const perCapita = familyIncome / familyMembers;
  const ratio = perCapita / minWage;

  return BENEFITS.map((b) => ({
    ...b,
    perCapita: Number(perCapita.toFixed(2)),
    eligibleByIncome: ratio <= b.maxPerCapitaRatio,
    readyToApply: ratio <= b.maxPerCapitaRatio && (!b.requiresCadUnico || Boolean(hasCadUnico))
  }));
}
