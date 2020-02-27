import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "",

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  isBeta: computed("item.beta", function() {
    return this.get("item.beta");
  }),

  timeFrameString: computed("item.timeframe.[]", function() {
    return (
      this.item.timeframes.slice(0, -2).join(", ") +
      (this.item.timeframes.slice(0, -2).length ? ", " : "") +
      this.item.timeframes
        .slice(-2)
        .join(this.item.timeframes.length === 2 ? " and " : ", and ")
    );
  }),

  actions: {
    requestIntegration() {
      // this.postDataToWebhook();
      this.showRequestModal();
    },
    returnNull() {
      return null;
    },
    moveToSchedule(uid) {
      this.moveToSchedule(uid);
    }
  },

  // postDataToWebhook() {
  //   var webHookUrl="";
  //   var req = new XMLHttpRequest();
  //   var myJSONStr = {
  //     "text": `${this.item.name} requested`,
  //   };

  //   req.open("POST", webHookUrl,true);
  //   req.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  //   req.send(JSON.stringify(myJSONStr));
  // },
});
