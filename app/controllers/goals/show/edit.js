import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  toast: service(),

  modalOpen: true,

  saveButtonLoading: false,

  period: computed("model.goal.value.displayIncrement", function() {
    switch (this.get("model.goal.value.displayIncrement")) {
      case "year":
        return "yearly";
      case "month":
        return "monthly";
      case "quarter":
        return "quarterly";
      case "week":
        return "weekly";
      case "day":
        return "daily";
      default:
        return this.get("model.goal.value.displayIncrement");
    }
  }),

  selectedGood: computed("model.goal.value.operator", function() {
    if (this.get("model.goal.value.operator") === "greater") {
      return "above"
    } else {
      return "below"
    }
  }),

  selectedBad: computed("model.goal.value.operator", function() {
    if (this.get("model.goal.value.operator") === "greater") {
      return "below"
    } else {
      return "above"
    }
  }),

  actions: {
    closeModal() {
      this.model.goal.value.rollbackAttributes();
      // this.set("modalOpen", false);
      this.transitionToRoute("goals.show");
      // this.set("modalOpen", true);
    },

    consoleLog(args) {
      console.log(args);
    },

    createNewAlert() {
      console.log("create new alert");
      this.transitionToRoute("goals.alerts", this.model.goal.value.id);
    },

    delete() {
      this.model.goal.value
        .destroyRecord()
        .then(() => {
          this.transitionToRoute("goals");
          this.get("toast").toast({ message: "Goal deleted" });
        })
        .catch(error => {
          console.log(error);
        });
    },

    handleOperatorChange(field, value) {
      if (field === "good") {
        if (value === "above") {
          this.set("model.goal.value.operator", "greater")
        } else {
          this.set("model.goal.value.operator", "less")
        }
      } else {
        if (value === "above") {
          this.set("model.goal.value.operator", "less")
        } else {
          this.set("model.goal.value.operator", "greater")
        }
      }
    },

    save() {
      this.saveGoal();
    }
  },

  saveGoal() {
    this.set("saveButtonLoading", true);
    let self = this;
    this.model.goal.value
      .save()
      .then(function() {
        self.set("saveButtonLoading", false);
        self.transitionToRoute("goals.show");
        self.get("toast").toast({ message: "Goal saved" });
      })
      .catch(error => {
        self.model.value.goal.rollbackAttributes();
        self.set("saveButtonLoading", false);
        console.log(error)
        // self.transitionToRoute("goals");
        // self.get("toast").toast({ message: error });
      });
  }
});
