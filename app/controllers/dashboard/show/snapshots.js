import Controller from "@ember/controller";
import { computed } from "@ember/object";
import moment from "moment";

export default Controller.extend({

  searchValue: null,

  filteredSnapshots: computed(
    "model.snapshots.value.@each",
    "searchValue",
    function() {
      let self = this;
      let snapshots;

      snapshots = self.get("model.snapshots.value");

      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return snapshots.filter(function(snapshot) {
          return (
            snapshot.name.toLowerCase().includes(query) ||
            moment(snapshot.createdAt)
              .format("LLL")
              .toLowerCase()
              .includes(query)
          );
        });
      }

      return snapshots;
    }
  ),

  actions: {
    closeModal() {
      this.transitionToRoute("dashboard/show");
    },

    filterSnapshots(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    }
  }
});