import { helper } from '@ember/component/helper';

export function consolidateHelper(params, hash) {
  var formula = hash.formula;
  var index = hash.index;
  var formulas = formula.filter(function(f) {
    return f.type != "operator";
  });
  if (formulas[index]) {
    if(formulas[index].name == "0"){
      return null
    }else{
      return formulas[index].name;
    }
  }else{
    return null
  }
}

export default helper(consolidateHelper);
