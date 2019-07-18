import Controller from '@ember/controller';

export default Controller.extend({
  acceptedFileTypes: ".csv,\
                      application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
                      application/vnd.ms-excel,\
                      image/*,\
                      .pdf",
  status: 'start',
  actions: {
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
    showPreviousUploads() {
      alert('previous uploads');
    },
    testAction(args, value, id) {
      // debugger;
      console.log('test fired');
    }
  },
  uploadFile(formData) {
    var self = this;
    self.set('status', 'uploading');
    var uploadToServer = Ember.$.ajax({
      url: 'http://localhost:3000/documents',
      data: formData,
      cache: false,
      contentType: false,
      processData: false,
      dataType: 'json',
      type: 'POST'
    });
    uploadToServer.then((data) => {
      self.transitionToRoute('document-reader.confirm');
      self.set('status', 'read');
    });
  },
  getDocumentReaderStatus() {

  },
  fetchMetrics() {

  },
});
