import Component from "@ember/component";
import layout from "../../templates/components/dashboard/object-picker";

export default Component.extend({
  classNames: ["Malartu-ObjectPicker"],

  layout,

  actions: {
    learnMore() {
      window.open("https://www.malartu.co/university");
    }
  },

});
