import Component from "@ember/component";
import { computed } from "@ember/object";
import moment from "moment";

export default Component.extend({
  tagName: "",

  item: null,

  itemId: null,

  accessibilityLabel: computed("item.name", function () {
    return `data pull`;
  }).readOnly(),

  formattedDate: computed("item.date", function () {
    return moment(this.item.date).format("LL");
  }),

  formattedMessage: computed("item.message", function () {
    if (this.item.message && this.item.message.stats) {
      return `Metric count: ${this.metricCount}`;
    } else {
      return `Updated: ${this.formattedUpdatedAt}`;
    }
  }),

  formattedUpdatedAt: computed("item.updated_at", function () {
    return moment(this.item.updated_at).format("lll");
  }),

  metricCount: computed("item.message", function () {
    if (this.item.message && this.item.message.stats) {
      return this.item.message.stats.metrics;
    } else {
      return 0;
    }
  }),

  badgeStatus: computed("item.status", function() {
    if (this.item.status) {
      switch (this.item.status) {
        case "enqueued":
          return "info";
        case "complete":
          return "success";
          case "failed":
            return "attention";
        default:
          return null;
      }
    } else {
      return null;
    }
  }),
});
