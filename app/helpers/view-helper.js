import Helper from "@ember/component/helper";
import { inject as service } from "@ember/service";

// Permission Helper
// view-helper "admin" "write" => false
// view-helper "write" "write" => true

export default Helper.extend({
  viewService: service(),

  compute: function (params) {
    let permissionLevel = params[0];
    let view = params[1];
    return this.viewService.canView(permissionLevel, view);
  },
});
