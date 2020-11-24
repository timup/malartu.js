import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  newOrgDisabled: true,
  didInsertElement: function() {
    this.ajax.request("/i2/plans/"+this.id).then((response) => {
      this.set("plan", response.plan);
      this.set("customer", response.customer);
    }, ()=> {
    });
  },
  actions: {
    verifyNewOrg: function() {
      var org = document.getElementById("newOrgID");
      if(org && org.value && org.value.length > 1) {
        this.set("newOrgDisabled", false);
      }
    },
    startNewAccountOnTrial: function() {
      var name = document.getElementById("newOrgID").value;
      var data = { customer: { name: name } };
      this.ajax.put("/i2/plans/"+this.id, data).then((response) => {
        window.location.reload();
      }, ()=> {
      });
    },
  },
});
