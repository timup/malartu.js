import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  user: service(),
  actions: {
    chooseFile: function() {
      // var input = document.createElement("INPUT");
      // input.setAttribute("type", "file");
      // this.set("input", input);
      // console.log(this.get("input"));
      // input.onchange = this.upload;
      var input = document.getElementById("logo");
      input.click();
    },
    upload: function(target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);

      this.ajax.file("/i2/user/logo", formData).then(response => {
        console.log(response);
        // let { document } = response;
        // self.transitionToRoute("document-reader.confirm", document.sid);
      });
    }
  }
});
