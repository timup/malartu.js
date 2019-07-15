import { helper } from '@ember/component/helper';

// Permission Helper
// view-helper "admin" "write" => false
// view-helper "write" "write" => true
export function viewHelper(params, hash) {
  var operator = hash.operator || "+";
  var one = params[0];
  var two = params[1];
  if(operator == "+") {
    return Number(one) + Number(two);
  }else if (operator == "-") {
    return Number(one) - Number(two);
  }
}

export default helper(viewHelper);
