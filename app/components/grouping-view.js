import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  ajax: service(),
  toast: service(),
  user: service(),
  naming: false,
  editing: [],
  sectionEditing: null,
  steps: [{name: "Data", url: "/i2/dashboard/elements/data?filter=By Datasource,User Defined Metric"}],
  didInsertElement: function() {
    this.fetchSections();
  },
  clientChange: observer("user.filter", function() {
    console.log("HERE");
    this.fetchSections();
  }),
  fetchSections: function() {
    this.get("ajax").request("/i2/custom_metrics/pluck?by=grouping").then((response) => {
      console.log(response);
      this.set("sections", response.sections);
    }, (e)=> {
      this.get('toast').toast({reponse: e});
    });
  },
  actions: {
    addSection: function(value) {
      if (this.get("sections").filter(function(s) {
        return s.name == value;
      }).length > 0) {
        this.get('toast').toast({message: "Section already exists"});
      }else{
        this.get("sections").pushObject({name: value});
        this.set("customMetrics", []);
        this.send("editSection", value);
        this.set("naming", false);
      }
    },
    editSection: function(name) {
      console.log(name);
      this.set("sectionEditing", name);
    },
    nameSection: function() {
      this.set("naming", !this.get("naming"));
    },
  }
});
