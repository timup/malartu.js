import Controller from '@ember/controller';
import { computed } from '@ember/object';

export default Controller.extend({
  actions: {
    filterUsers(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    }
  },
  filteredUsers: computed(
    "model.users.@each",
    "filter",
    "searchValue",
    function() {
      let self = this;
      let users = this.model.users;
      console.log(this.model);
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return users.filter(function(user) {
          return user.email.toLowerCase().includes(query);
        });
      }
      return users;
    }
  ),
});
