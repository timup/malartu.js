import { helper } from '@ember/component/helper';

export function malartuDataTableInsertPresentationalCell([cells]) {
  let [fixedCell, ...rest] = cells;
  return [fixedCell, '', ...rest];
}

export default helper(malartuDataTableInsertPresentationalCell);
