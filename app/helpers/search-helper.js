import { helper } from '@ember/component/helper';

// Cell Helper
export function searchHelper(params, hash) {
  var array = hash.values;
  var search = hash.search;
  var field = hash.field;
  if(!search || search.length < 1) { return array; }
  return array.filter(function(value) {
    var searchIn = value;
    if(field) { searchIn = value[field]; }
    return String(searchIn).toLowerCase().includes(String(search).toLowerCase().trim());
  });
}
export default helper(searchHelper);
