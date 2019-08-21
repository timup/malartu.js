import { helper } from '@ember/component/helper';

// Filter Helper
export function filterHelper(params, hash) {
  var field = hash.field;
  var value = hash.value;
  console.log(params);
  if(params[0]){
    return params[0].filter(function(item) {
      return item[field] == value;
    });
  }else{
    return [];
  }
}

export default helper(filterHelper);
