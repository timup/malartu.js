import { helper } from '@ember/component/helper';

export function firstLetterHelper(params) {
  return String(params[0] || "").slice(0,1);
}

export default helper(firstLetterHelper);
