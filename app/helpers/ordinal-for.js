import { helper } from "@ember/component/helper";
import ordinalIndicator from "../utils/ordinal-indicator";

export default helper(function ordinalFor([number]) {
  return ordinalIndicator(number);
});
