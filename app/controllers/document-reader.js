import Controller from '@ember/controller';

export default Controller.extend({
  acceptedFileTypes: ".csv,\
                      application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
                      application/vnd.ms-excel,\
                      image/*,\
                      .pdf",
  status: 'start', // start, uploading, read, confirmed, mapped, imported
  fileData: null,
  actions: {
    getMoreInfo() {
      alert('stuff!');
    },
    handleFileDrop(event) {
      if (event[0]) {
        console.log('save', event[0]);

        var formData = new FormData;
        formData.append("file", event[0]);
        this.set('formData', formData)
        this.uploadFile()

        // NOTES - One attempt at file encoding using FileReader
        // 
        // var reader = new FileReader();
        // reader.onload = function (e) {
        //   var data = e.target.result;
        //   that.set('fileData', data);
        //   that.uploadFile();
        // };
        // reader.readAsDataURL(event[0]);
        
      }

      // NOTES - original malartu implementation of error handling
      // 
      // if (event.length > 0) {
      //   let file = event[0]
      //   if (file.size < 50000000) {
      //     this.uploadFile(event[0])
      //   } else {
      //     let msg = 'File is too large.';

      //     if(file.name.includes('.xlsx')) {
      //       msg += ' Try converting your Excel file to a CSV.';
      //     }

      //     alert(msg)
      //   }
      // } else {
      //   let msg = 'File could not be uploaded.';
      //   alert(msg)
      // }
    },
    showPreviousUploads() {
      alert('previous uploads');
    }
  },
  uploadFile() {
    this.set('status', 'uploading');

    var uploadToServer = Ember.$.ajax({
      url: 'http://localhost:3000/documents',
      data: this.get('formData'),
      cache: false,
      contentType: false,
      processData: false,
      dataType: 'json',
      type: 'POST'
    });

    uploadToServer.then((data) => {
      console.log('uploaded data', data);
    });
  },
  getDocumentReaderStatus() {

  },
  fetchMetrics() {

  },
  
});
