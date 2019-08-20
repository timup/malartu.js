import Helper from '@ember/component/helper';
import { inject as service } from '@ember/service';

export default Helper.extend({
  dateDisplay: service(),
  compute: function(params) {
    var date = params[0];
    if(date){
      return this.dateDisplay.dateFor(date, params[1]);
    }else{
      return "";
    }
  }
});
