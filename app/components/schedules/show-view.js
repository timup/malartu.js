import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  bar: "schedule",
  clientChange: observer("user.filter", function() {
    this.fetchSchedule();
  }),
  didInsertElement: function() {
    this.fetchSchedule();
  },
  fetchSchedule: function() {
    this.get("ajax").request("/i2/schedules/"+this.get("integration")+"?"+this.get("user.filter")).then((resp) => {
      this.set("schedule", resp.schedule);
    }, ()=> {
    });
  },
  actions: {
    deactivate: function() {
      if(!confirm('Are you sure?')) { return true; } else{
        this.get("ajax").delete("/i2/schedules/"+this.get("integration")+"?"+this.get("user.filter")).then((resp) => {
          this.set("schedule", resp.schedule);
        }, ()=> {
        });
      }
    },
    openBar: function(bar) {
      if(this.get("bar") == bar) {
        this.set("bar", null);
      }else{
        this.set("bar", bar);
      }
    },
    updateField: function(field) {
      console.log(this.get("schedule")[field]);
      var data = {};
      data[field] = this.get("schedule")[field];
      this.get("ajax").put("/i2/schedules/"+this.get("integration")+"?"+this.get("user.filter"), data).then((response) => {
        console.log(response);
      }, ()=> {
      });
    },
  }
});
