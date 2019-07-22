import { helper } from '@ember/component/helper';

export function viewHelper(params, hash) {
  var operator = hash.operator || "+";
  var one = params[0];
  var two = params[1];
  if(operator == "+") {
    return Number(one) + Number(two);
  }else if (operator == "-") {
    return Number(one) - Number(two);
  }else if (operator == "/") {
    return Number(one) / Number(two);
  }
}

export default helper(viewHelper);
