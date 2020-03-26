import Helper from "@ember/component/helper";
import { inject as service } from "@ember/service";

export default Helper.extend({
  numberStyle: service(),
  compute: function(params, hash) {
    var value = params[0];
    if (Number.isNaN(value)) {
      return NaN;
    }
    if (typeof value === "undefined") {
      return "";
    } else {
      var type = hash.type;
      var decimals = hash.decimals;
      var number = this.get("numberStyle").numberWithDecimals(value, decimals);
      if (type == "percent") {
        number = this.get("numberStyle").numberWithDecimals(
          value * 100,
          decimals
        );
      }
      return this.get("numberStyle").numberWithFormat(number, type);
    }
  }
});
