import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  toast: service(),

  greenError: null,

  modalOpen: true,

  nameError: null,

  redError: null,

  saveButtonLoading: false,

  showErrorBanner: false,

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
      return "above";
    } else {
      return "below";
    }
  }),

  selectedBad: computed("model.goal.value.operator", function() {
    if (this.get("model.goal.value.operator") === "greater") {
      return "below";
    } else {
      return "above";
    }
  }),

  actions: {
    closeModal() {
      this.model.goal.value.rollbackAttributes();
      this.transitionToRoute("goals.show");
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

    handleNameChange(value) {
      if (value) {
        this.set("model.goal.value.name", value);
        this.set("nameError", null);
      } else {
        this.set("nameError", "Goal name is required");
      }
    },

    handleGreenChange(value) {
      if (value) {
        if (isNaN(value)) {
          this.set("greenError", "Goal range must be a number");
        } else {
          this.set("model.goal.value.green", value);
          this.set("greenError", null);
        }
      } else {
        this.set("greenError", "Goal range is required");
      }
    },

    handleRedChange(value) {
      if (value) {
        if (isNaN(value)) {
          this.set("redError", "Goal range must be a number");
        } else {
          this.set("model.goal.value.green", value);
          this.set("redError", null);
        }
      } else {
        this.set("redError", "Goal range is required");
      }
    },

    handleOperatorChange(field, value) {
      if (field === "good") {
        if (value === "above") {
          this.set("model.goal.value.operator", "greater");
        } else {
          this.set("model.goal.value.operator", "less");
        }
      } else {
        if (value === "above") {
          this.set("model.goal.value.operator", "less");
        } else {
          this.set("model.goal.value.operator", "greater");
        }
      }
    },

    hideErrorBanner() {
      this.set("showErrorBanner", false);
    },

    save() {
      this.saveGoal();
    }
  },

  goalIsValid() {
    let { nameError, greenError, redError } = this.getProperties(
      "nameError",
      "greenError",
      "redError"
    );

    if (nameError || greenError || redError) {
      return false;
    } else {
      return true;
    }
  },

  saveGoal() {
    if (this.goalIsValid()) {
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
          console.log(error);
        });
    } else {
      this.set("showErrorBanner", true);
    }
  }
});
