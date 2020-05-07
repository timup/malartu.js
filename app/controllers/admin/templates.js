import Controller from '@ember/controller';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),

  toast: service(),

  newTemplateAuthorDescription: null,

  newTemplateAuthorLink: null,

  newTemplateAuthorName: null,

  newTemplateDescription: null,

  newTemplateImageUrl: null,

  newTemplateKind: "board",

  newTemplateName: null,

  newTemplateVideoLink: null,

  actions: {
    viewTemplate: function(id) {
      var template = this.model.templates.filter(function(t) {
        return id == t.id;
      })[0];
      if(template) {
        this.set("viewingTemplate", template);
      }
    },

    hideModal: function() {
      this.set("viewingTemplate", null);
      this.set("creating", false);
    },

    updateTemplate: function(id, name, event) {
      let data = {};
      let value = typeof event === "boolean" ? event : event.target.value;
      data[name] = value;

      if(name == "json") { data[name] = JSON.parse(value); }
      this.get("ajax").put("/i2/admin/templates/"+id, {template: data}).then(() => {
        if(name == "json") { value = JSON.parse(value); }
        set(this.viewingTemplate, name, value);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },

    updateTemplateDescription(id, type, value) {
      let data = {};
      data.description = value;

      this.get("ajax").put("/i2/admin/templates/"+id, {template: data}).then(() => {
        if(name == "json") { value = JSON.parse(value); }
        set(this.viewingTemplate, name, value);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },

    setNewTemplateDescription(type, value) {
      this.set("newTemplateDescription", value);
    },

    new: function() {
      this.set("creating", true);
    },

    create: function() {
      var data = {
        author_description: this.get("newTemplateAuthorDescription"),
        author_link: this.get("newTemplateAuthorLink"),
        author_name: this.get("newTemplateAuthorName"),
        name: this.get("newTemplateName"),
        description: this.get("newTemplateDescription"),
        kind: this.get("newTemplateKind"),
        live: false,
        image_url: this.get("newTemplateImageUrl"),
        video_link: this.get("newTemplateVideoLink")
      };
      this.get("ajax").post("/i2/admin/templates", {template: data}).then((resp) => {
        this.model.templates.pushObject(resp.template);
        this.set("creating", false);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
  },

  templateList: computed("model.templates.length", function() {
    return (this.model.templates || []).map(function(s) {
      set(s, "message", s.name + " - " + s.id + " (" + s.kind + ")");
      return s;
    });
  }),
  
  jsonView: computed("viewingTemplate.{id,json}", function() {
    return JSON.stringify(this.viewingTemplate.json, null, 2);
  }),
});
