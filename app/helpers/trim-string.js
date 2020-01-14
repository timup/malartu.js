import { helper } from '@ember/component/helper';
import { htmlSafe } from '@ember/template';

export default helper(function trimString([passedString, startstring, endstring]) {
  var theString = (passedString || "").substring( startstring, endstring );
  return new htmlSafe(theString)
});
