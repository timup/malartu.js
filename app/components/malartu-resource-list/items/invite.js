import Component from "@ember/component";
import { computed } from "@ember/object";
import moment from "moment";

export default Component.extend({
  createdAgo: computed("item.createdAt", function() {
    return moment(this.item.createdAt).fromNow();
  })
});
