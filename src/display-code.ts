const categories = ['C', 'HS', 'HW', 'P'];
const periods = ['GEN', 'QIN', 'HAN', 'TANG', 'SONG', 'YUAN', 'MING', 'QING', 'ROC', 'PRC'];

export function compareDisplayCodes(a: { display_code: string }, b: { display_code: string }) {
  const [categoryA, eraA, serialA] = a.display_code.split('-');
  const [categoryB, eraB, serialB] = b.display_code.split('-');
  return categories.indexOf(categoryA) - categories.indexOf(categoryB)
    || periods.indexOf(eraA) - periods.indexOf(eraB)
    || eraA.localeCompare(eraB, 'zh-CN')
    || Number(serialA) - Number(serialB);
}

type GarmentOrder = {
  display_code: string;
  kind: string;
  gender: string;
  age?: string | null;
  seasons?: string[] | null;
};

function summerRank(item: GarmentOrder) {
  if (item.kind === 'costume' && item.gender === '女' &&
      item.age !== '儿童' && item.age !== '少年' && item.seasons?.includes('夏')) {
    return item.seasons.length;
  }
  return 5;
}

export function compareGarments(a: GarmentOrder, b: GarmentOrder) {
  return summerRank(a) - summerRank(b) || compareDisplayCodes(a, b);
}

const featuredPoseIds = new Set([
  'P033', 'P034', 'P037', 'P038', 'P041', 'P045', 'P048', 'P055', 'P063',
  'P072', 'P073', 'P098', 'P099', 'P100', 'P109', 'P119', 'P120', 'P121',
  'P123', 'P132', 'P137', 'P138', 'P139', 'P161', 'P169', 'P201', 'P202',
]);

export function comparePoses(a: { id: string; display_code: string }, b: { id: string; display_code: string }) {
  return Number(featuredPoseIds.has(b.id)) - Number(featuredPoseIds.has(a.id)) || compareDisplayCodes(a, b);
}

export function compareNewFirst(a: { isNew?: boolean }, b: { isNew?: boolean }) {
  return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
}
