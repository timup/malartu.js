import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { inject as controller } from "@ember/controller";
import { later } from '@ember/runloop';

export default Controller.extend({
  ajax: service(),
  toast: service(),
  windowView: service(),

  childController: controller("document-reader.confirm"),

  // windowView: service(),

  acceptedFiles: "",

  acceptedFileTypes:
    ".csv,\
    text/csv,\
    application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
    .png,\
    image/png,\
    .jpg,\
    image/jpg,\
    .jpeg,\
    image/jpeg,\
    .pdf,\
    application/pdf,\
    application/vnd.ms-excel,",

  files: "",

  isMappingMetric: false,

  rejectedFiles: "",

  showErrors: false,

  showWarnings: false,

  status: "start",

  warningMessage: "",

  actions: {
    addMetric(metric) {
      this.childController.send("addMetric", metric);
    },
    handleFileDrop(files, acceptedFiles, rejectedFiles) {
      this.set("files", [...this.files, ...acceptedFiles]);
      this.set("rejectedFiles", rejectedFiles);
      this.set("showErrors", rejectedFiles.length > 0);

      if (acceptedFiles.length) {
        let file = acceptedFiles[0];
        if (file.size < 50000000) {
          var formData = new FormData();
          formData.append("file", file);
          this.uploadFile(formData);
        } else {
          this.set("showWarnings", true);
          let message = "File is too large.";
          if (file.name.includes(".xlsx")) {
            message += " Try converting your Excel file to a CSV.";
          }
          this.set("warningMessage", message);
        }
      }
    },
    hideErrors() {
      this.set("showErrors", false);
    },
    hideWarnings() {
      this.set("showWarnings", false);
    },
    selectMetric() {
      this.set("isMappingMetric", true);
    },
    showPreviousUploads() {
      alert("previous uploads");
    }
  },

  uploadFile(formData) {
    this.set("status", "uploading");
    var controller = this;
    this.ajax
      .file("/i2/documents/", formData)
      .then(response => {
        let { document } = response;
        this.transitionToRoute("document-reader.confirm", document.sid);
      })
      .catch(function(error) {
        controller.set("status", "reloading");
        controller.toast.toast({response: error});
        later((function() {
          controller.setProperties({
            acceptedFiles: "",
            files: "",
            rejectedFiles: "",
            status: "start",
            showDocReader: true
          });
        }), 400);
      });
  }
});
