export function normalizeAssessmentCode(assessmentCode: string): string {
  return assessmentCode.replace(/^ASM-/, 'ASM');
}
