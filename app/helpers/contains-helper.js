import { helper } from '@ember/component/helper';

export function containsHelper(params) {
  return params[0].includes(params[1]);
}

export default helper(containsHelper);
