import { helper } from "@ember/component/helper";
import { capitalize } from "@ember/string";

export default helper(function kapitalize(params) {
  if (params[0]) {
    return capitalize(params[0]);
  } else {
    return;
  }
});
