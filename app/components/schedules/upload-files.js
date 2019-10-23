import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  toast: service(),
  dateDisplay: service(),
  didInsertElement: function() {
    var timeframes = this.get("schedule.pull_schedule").mapBy("timeframe").uniq();
    this.set("timeframe", timeframes[0]);
    this.set("timeframes", timeframes);
  },
  uploadingFor: computed("timeframe", "date", function() {
    if(this.timeframe && this.date){
      return this.dateDisplay.dateFor(this.date, {display_increment: this.timeframe});
    }else{
      return "";
    }
  }),

  acceptedFileTypes:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,\
    application/vnd.ms-excel,",

  acceptedReports: computed("schedule.integration", function() {
    switch(this.schedule.integration){
      case 'club_ready':
        return "Frozen Members, Lost Members, MemberList, New Members, Referrals, and Settlement Summary";
    }
    return "";
  }),

  status: "waiting",

  actions: {
    selectDate() {
      var date = document.getElementById('reportDate').value;
      this.set("date", date);
    },
    timeframeUpdate(value) {
      this.set("timeframe", value);
    },
    handleFileDrop(files, acceptedFiles, rejectedFiles) {
      this.set("status", "uploading");
      this.set("rejectedFiles", rejectedFiles);
      this.set("showErrors", rejectedFiles.length > 0);
      if (acceptedFiles.length) {
        var formData = new FormData();
        for (var i = 0; i < acceptedFiles.length; i++) {
          var file = acceptedFiles[i];
          if (file.size < 50000000) {
            formData.append("file["+i+"]", file);
          } else {
            this.set("showWarnings", true);
            let message = "File is too large.";
            if (file.name.includes(".xlsx")) {
              message += " Try converting your Excel file to a CSV.";
            }
            this.set("warningMessage", message);
          }
        }
        formData.append("date", this.date);
        formData.append("timeframe", this.timeframe);
        this.uploadFile(formData);
      }
    },
  },
  uploadFile(formData) {
    var integration = this.schedule.integration;
    var component = this;
    this.set("status", "uploading");
    this.ajax
      .file("/i2/schedules/"+integration+"/uploads", formData)
      .then(() => {
        component.toast.toast({message: "Uploaded!"});
        later((function() {
          component.toast.toast({message: "Your data is being imported into malartu metrics"});
          component.set("status", "complete");
        }), 10000);
      })
      .catch(function(error) {
        component.toast.toast({response: error});
        component.set("status", "error");
      });
  }
});
