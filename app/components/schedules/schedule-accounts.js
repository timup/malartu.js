import Component from "@ember/component";
import { computed, set } from "@ember/object";
import { task } from "ember-concurrency";
import { inject as service } from "@ember/service";

export default Component.extend({
  ajax: service(),

  accounts: computed("user.filter", function () {
    return this.accountTask.perform();
  }),

  accountTask: task(function* () {
    return yield this.get("ajax")
      .request("/i2/schedules/" + this.schedule.integration + "/accounts")
      .then(
        (r) => {
          return r.schedule.accounts;
        },
        () => {
          return {};
        }
      );
  }),

  actions: {
    setAccount(v) {
      var account = this.accounts.value.filter(function (a) {
        return a.id == v;
      })[0];
      if (account) {
        set(this.schedule.extras, "account", account);
        this.updateSchedule("extras");
      }
    },
  },
});
