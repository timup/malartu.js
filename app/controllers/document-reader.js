import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { inject as controller } from '@ember/controller';

export default Controller.extend({
  ajax: service(),
  childController: controller('document-reader.confirm'),
  windowView: service(),
  acceptedFileTypes: ".csv,\
                      application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
                      application/vnd.ms-excel,\
                      image/*,\
                      .pdf",
  isMappingMetric: false,
  status: 'start',
  actions: {
    addMetric(metric) {
      this.childController.send('addMetric', metric);
    },
    handleFileDrop(event) {
      let msg;
      if (event[0]) {
        let file = event[0]
        if (file.size < 50000000) {
          var formData = new FormData;
          formData.append("file", file);
          this.uploadFile(formData);
        } else {
          msg = 'File is too large.';
          if(file.name.includes('.xlsx')) {
            msg += ' Try converting your Excel file to a CSV.';
          }
          alert(msg)
        }
      } else {
        msg = 'File could not be uploaded.';
        alert(msg)
      }
    },
    selectMetric() {
      this.set('isMappingMetric', true);
    },
    showPreviousUploads() {
      alert('previous uploads');
    },
    testAction(args, value, id) {
      // TODO - remove for prod
      console.log('test fired');
    }
  },
  uploadFile(formData) {
    var self = this;
    self.set('status', 'uploading');

    this.get("ajax").file("/i2/documents/", formData).then((response) => {
      let { data } = response;
      self.transitionToRoute('document-reader.confirm', data.attributes.id);
    });
  },
});
