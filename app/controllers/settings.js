import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed, set } from '@ember/object';
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  random: service(),

  timezones: service(),

  toast: service(),

  user: service(),

  actions: {
    addTheme() {
      var colors = this.chart1+","+this.chart2+","+this.chart3+","+this.chart4+","+this.chart5+","+this.chart6+","+this.chart7+","+this.chart8;
      this.get("ajax").post("/i2/themes", {theme: {colors: colors}}).then((resp) => {
        this.themes.value.pushObject(resp.theme);
        this.set("addingTheme", false);
        this.toast.toast({message: "Created Theme"});
      }, (e)=> {
        this.toast.toast({response: e});
      });
    },

    toggleTheme() {
      this.set("addingTheme", !this.addingTheme);
    },

    chooseFile: function(id) {
      var input = document.getElementById(id);
      input.click();
    },

    updateCustomer: function(field, value) {
      var data = {};
      data[field] = value;
      this.get("ajax").put("/i2/customer", data).then(() => {
        set(this.user.customer, field, value);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },

    toggleBilling: function() {
      this.set("showBilling", !this.showBilling);
    },

    upload: function(target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);
      this.ajax.file("/i2/customer/logo", formData).then(response => {
        set(this.get("user.customer"), "logo", response.customer.logo+"?"+this.get("random").hex(5));
      });
    },

    uploadSubdomain: function(target) {
      var formData = new FormData();
      var file = target.files[0];
      if(file.type == "image/png"){
        if(file.size <= 100000) { // 100 kb
          formData.append("file", file);
          this.ajax.file("/i2/customer/subdomain", formData).then(response => {
            set(this.user.customer, "subdomain", response.customer.subdomain);
            set(this.user.customer, "subdomain_url", response.customer.subdomain_url);
          });
        }else{
          this.toast.toast({message: "Must be a under 100 KB"});
        }
      }else{
        this.toast.toast({message: "Must be a PNG"});
      }

    }
  },

  clients: computed(function() {
    return this.clientsTask.perform();
  }),

  clientsTask: task(function *() {
    this.ajax.set("filter", null)
    return yield this.ajax.request("/i2/clients").then((response) => {
      return response.clients;
    }, ()=> {
      return [];
    });
  }),

  plans: computed("user.account.id", function() {
    return this.plansTask.perform();
  }),

  plansTask: task(function *() {
    this.ajax.set("filter", null)
    return yield this.get("ajax").request("/i2/client/plans").then((response) => {
      return response.plans;
    }, ()=> {
      return [];
    });
  }),

  themes: computed(function() {
    return this.themesTask.perform();
  }),
  
  themesTask: task(function*() {
    this.ajax.set("filter", null)
    let themes = yield this.get("ajax").request("/i2/themes").then((r) => {
      return r.themes;
    }, ()=> {
      return [];
    });
    return themes;
  }).cancelOn("deactivate")

});
