import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  newOrgDisabled: true,
  didInsertElement: function() {
    this.get("ajax").request("/i2/plans/"+this.get("id")).then((response) => {
      this.set("plan", response.plan);
      this.set("customer", response.customer);
    }, ()=> {
    });
  },
  actions: {
    verifyNewOrg: function() {
      console.log("HERE!@");
      var org = document.getElementById("newOrgID");
      console.log(org, org.value, org.value.length);
      if(org && org.value && org.value.length > 1) {
        this.set("newOrgDisabled", false);
      }
    },
    startNewAccountOnTrial: function() {
      var name = document.getElementById("newOrgID").value;
      var data = { customer: { name: name } };
      this.get("ajax").put("/i2/plans/"+this.get("id"), data).then((response) => {
        console.log(response);
        window.location.reload();
      }, ()=> {
      });
    },
  },
});
