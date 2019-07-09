import Controller from '@ember/controller';

export default Controller.extend({
  acceptedFileTypes: ".csv,\
                      application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
                      application/vnd.ms-excel,\
                      image/*,\
                      .pdf",
  status: 'start', // start, uploading, read, confirmed, mapped, imported
  actions: {
    getMoreInfo() {
      alert('stuff!');
    },
    handleFileDrop(event) {
      if (event.length > 0) {
        let file = event[0]
        if (file.size < 50000000) {
          this.uploadFile(event[0])
        } else {
          let msg = 'File is too large.';

          if(file.name.includes('.xlsx')) {
            msg += ' Try converting your Excel file to a CSV.';
          }

          alert(msg)
        }
      } else {
        let msg = 'File could not be uploaded.';
        alert(msg)
      }
    },
    showPreviousUploads() {
      alert('previous uploads');
    }
  },
  uploadFile(file) {
    this.set('status', 'uploading');
    console.log(file);
  }
});
