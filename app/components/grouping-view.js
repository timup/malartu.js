import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  ajax: service(),

  spacer: service(),

  toast: service(),

  user: service(),

  naming: false,

  sectionEditing: null,

  steps: [{name: "Data", url: "/i2/dashboard/elements/data?filter=By Datasource,User Defined Metric"}],
  
  didInsertElement: function() {
    this.fetchSections();
  },

  clientChange: observer("user.filter", function() {
    this.set("sectionEditing", null);
    this.spacer.setHeight();
    this.fetchSections();
  }),

  fetchSections: function() {
    this.get("ajax").request("/i2/custom_metrics/pluck?by=grouping").then((response) => {
      this.set("sections", response.sections);
    }, (e)=> {
      this.toast.toast({reponse: e});
    });
  },

  actions: {
    addSection: function(value) {
      if (this.sections.filter(function(s) {
        return s.name == value;
      }).length > 0) {
        this.toast.toast({message: "Section already exists"});
      }else{
        this.sections.pushObject({name: value});
        this.set("customMetrics", []);
        this.send("editSection", value);
        this.set("naming", false);
      }
    },

    editSection: function(name) {
      this.set("sectionEditing", name);
    },

    removeSection: function(value) {
      var section = this.sections.filter(function(s) {
        return s.name == value;
      })[0];
      if (section) {
        this.sections.removeObject(section);
      }
    },
    
    nameSection: function() {
      this.set("naming", !this.get("naming"));
    },
  }
});
