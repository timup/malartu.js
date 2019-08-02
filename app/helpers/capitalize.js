import { helper } from '@ember/component/helper';
import { capitalize } from '@ember/string';

export default helper(function kapitalize(params/*, hash*/) {
  return capitalize(params[0]);
});
