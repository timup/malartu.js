import { helper } from '@ember/component/helper';

// Cell Helper
export function columnHelper(params, hash) {
  // var row = hash.row;
  var offset = hash.offset;
  var column = hash.column;
  var cells = hash.cells.filter(function(cell) {
    return cell.column_id == column.id;
  });
  if(hash.return == "budget"){
    var budgets = cells.map(function(c) { return c.metric.budget; });
    return budgets.uniq().length == 1 && budgets.uniq()[0] == true;
  }else if(hash.return == "prior"){
    var priors = cells.map(function(c) { return c.prior; });
    if(priors.uniq().length == 1){
      return priors[0];
    }else{
      return 0;
    }
  }else if(cells[0] && hash.data){
    var data = hash.data.cells.filter(function(c) {
      return c.id == cells[0].id;
    })[0];
    if(data) {
      return data.values[offset].date;
    }
  }
}

export default helper(columnHelper);
