import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed, observer } from '@ember/object';
import { later } from '@ember/runloop';
import { task } from 'ember-concurrency';

export default Controller.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  user: service(),

  loading: false,

  name: "",

  step: 0,

  steps: ["name", "info", "clients", "goal"],

  clientCount: 5,
  
  clientArray: computed("clientCount", function() {
    var array = [];
    for (var i = 0; i < this.clientCount; i++) {
      array.pushObject(i + 1);
    }

    return array;
  }),

  existingCustomer: observer("user.account.id", function() {
    if(this.user.account.id && !this.override && this.router.currentRoute.name == "setup"){
      this.toast.toast({message: "You already have a customer setup."});
      this.router.transitionTo('dashboard');
    }
  }),
  
  actions: {
    createCustomer() {
      let data = {
        plan: "Essential",
        customer: this.name
      };

      this.set("loading", true);

      this.get("ajax").post("/i2/customers", data).then((response) => {
        this.waitForUserTask.perform(response);
      }, (e)=> {
        this.set("override", false);
        this.get("toast").toast({response: e});
      });
    },

    addMore: function() {
      this.set("clientCount", this.clientCount + 5);
    },

    next: function() {
      var valid = true;
      var nextStep = this.step + 1;
      var message = "Please complete all fields";
      if(this.step == 0) {
        var plan = document.getElementById('plan');
        var customerName = document.getElementById('customerName');
        if(plan.value.length  == 0) { valid = false; }
        if(customerName.value.length  == 0) { valid = false; }
        // Set Fields for later
        this.set("plan", plan.value);
        this.set("customerName", customerName.value);
        // Set to save when not advisor
        if(plan.value != "Advisor") { nextStep = 4; }
      }else if(this.step == 1) {
        var numberOfClients = document.getElementById('clientCount');
        var clientPercentage = document.getElementById('clientPercentage');
        var billing = document.getElementById('billing');
        var clientPrice = document.getElementById('clientPrice');

        if(numberOfClients.value.length  == 0) { valid = false; }
        if(clientPercentage.value.length  == 0) { valid = false; }
        if(billing.value.length  == 0) { valid = false; }
        if(clientPrice.value.length  == 0) { valid = false; }
        // Set Fields for later
        this.set("numberOfClients", numberOfClients.value);
        this.set("clientPercentage", clientPercentage.value);
        this.set("billing", billing.value);
        this.set("clientPrice", clientPrice.value);
      }else if(this.step == 2){
        var clients = [];
        for (var i = 0; i < this.clientArray.length; i++) {
          var el = document.getElementById('clientName'+this.clientArray[i]);
          if(el.value.length > 0) {
            clients.pushObject(el.value);
          }
        }
        if(clients.length == 0) { valid = false; }
        message = "You must setup at least 1 client";
        // Set Fields for later
        this.set("clients", clients);
      }else if(this.step == 3){
        var challenge = document.getElementById('challenge');
        if(challenge.value.length == 0) { valid = false; }
        // Set Fields for later
        this.set("challenge", challenge.value);
      }

      if(valid) {
        if (this.steps[nextStep]) {
          this.set("step", this.step + 1);
          var c = this;
          later((function() { c.send("valid"); }), 200);
        }else{
          var data = {
            customer: this.customerName,
            plan: this.plan,
            info: {
              numberOfClients: this.numberOfClients,
              clientPercentage: this.clientPercentage,
              billing: this.billing,
              clientPrice: this.clientPrice,
              challenge: this.challenge
            },
            clients: this.clients
          };
          this.set("override", true);
          this.get("ajax").post("/i2/customers", data).then((response) => {
            this.user.setUser();
            if(response.customer.trial_end_at) {
              this.router.transitionTo("/dashboard?pop=welcome");
            }else{
              this.router.transitionTo("/plan?nextRoute="+ encodeURIComponent("dashboard?pop=welcome"));
            }
          }, (e)=> {
            this.set("override", false);
            this.get("toast").toast({response: e});
          });
        }
      }else{
        this.get('toast').toast({message: message});
      }
    },
    
    valid: function() {
      var valid = true;
      if(this.step == 0) {
        var plan = document.getElementById('plan');
        if(plan.value.length == 0) { valid = false; }
        var customerName = document.getElementById('customerName');
        if(customerName.value.length == 0) { valid = false; }
      }else if(this.step == 1) {
        var numberOfClients = document.getElementById('clientCount');
        var clientPercentage = document.getElementById('clientPercentage');
        var billing = document.getElementById('billing');
        var clientPrice = document.getElementById('clientPrice');

        if(numberOfClients.value.length  == 0) { valid = false; }
        if(clientPercentage.value.length  == 0) { valid = false; }
        if(billing.value.length  == 0) { valid = false; }
        if(clientPrice.value.length  == 0) { valid = false; }
      }else if(this.step == 2){
        var clients = [];
        for (var i = 0; i < this.clientArray.length; i++) {
          var el = document.getElementById('clientName'+this.clientArray[i]);
          if(el.value.length > 0) {
            clients.pushObject(el.value);
          }
        }
        if(clients.length == 0) { valid = false; }
        // Set Fields for later
        this.set("clients", clients);
      }else if(this.step == 3){
        var challenge = document.getElementById('challenge');
        if(challenge.value.length == 0) { valid = false; }
        // Set Fields for later
        this.set("challenge", challenge.value);
      }
      this.set("valid", valid);
    },
  },

  waitForUserTask: task(function *(response) {
    this.set("override", true);
    yield this.user.setUser();

    // if(response.customer.trial_end_at) {
      this.router.transitionTo("home", {queryParams: {newCustomer: true}});
    // }else{
    //   this.router.transitionTo("/plan?nextRoute="+ encodeURIComponent("/?pop=welcome"));
    // }
    return true;
  }),
});
