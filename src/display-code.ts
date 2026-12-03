const categories = ['C', 'I', 'HS', 'HW', 'P'];
const periods = ['GEN', 'QIN', 'HAN', 'TANG', 'SONG', 'YUAN', 'MING', 'QING', 'ROC', 'PRC'];

export function compareDisplayCodes(a: { display_code: string }, b: { display_code: string }) {
  const [categoryA, eraA, serialA] = a.display_code.split('-');
  const [categoryB, eraB, serialB] = b.display_code.split('-');
  return categories.indexOf(categoryA) - categories.indexOf(categoryB)
    || periods.indexOf(eraA) - periods.indexOf(eraB)
    || eraA.localeCompare(eraB, 'zh-CN')
    || Number(serialA) - Number(serialB);
}
