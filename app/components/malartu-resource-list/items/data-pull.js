import Component from '@ember/component';
import { computed } from "@ember/object";
import moment from "moment";

export default Component.extend({
  tagName: '',

  item: null,

  itemId: null,

  accessibilityLabel: computed("item.name", function() {
    return `data pull`;
  }).readOnly(),

  formattedDate: computed("item.date", function() {
    return moment(this.item.date).format("LL");
  })
});