import { helper } from '@ember/component/helper';

export function consolidateHelper(params, hash) {
  var formula = hash.formula;
  var index = hash.index;
  var r = hash.return;
  var formulaTypes = formula.map(function(m) { return m.type; }).uniq();
  var isParent = formulaTypes.length == 1 && formulaTypes[0] == "custom";

  if (r == "parent?") {
    return isParent;
  }else if(formula[index]) {
    if(formula[index].name == "0"){
      return "...";
    }else{
      if(r == "id"){
        return formula[index].id;
      }else{
        return formula[index].name;
      }
    }
  }else{
    return "...";
  }
}

export default helper(consolidateHelper);
