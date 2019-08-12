import { helper } from '@ember/component/helper';

export function viewHelper(params, hash) {
  var operator = hash.operator || "+";
  var one = params[0];
  var two = params[1];
  one = String(one).replace(/,/g, '');
  two = String(two).replace(/,/g, '');
  if(operator == "+") {
    return Number(one) + Number(two);
  }else if (operator == "-") {
    return Number(one) - Number(two);
  }else if (operator == "/") {
    if(Number(two) == 0) {
      return 0.0;
    }
    return Number(one) / Number(two);
  }else if (operator == "*") {
    return Number(one) * Number(two);
  }else if (operator == "%") {
    return Number(one) % Number(two);
  }
}

export default helper(viewHelper);
