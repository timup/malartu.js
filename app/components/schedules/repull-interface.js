import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { later } from "@ember/runloop";

export default Component.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  uid: "",

  prev: 29,

  current: 30,

  next: 31,

  type: "Repull", // Repull or Refresh

  pickBy: "days", // days or calendar

  didInsertElement: function() {
    this.listener();
    var timeframes = this.get("schedule.pull_schedule")
      .mapBy("timeframe")
      .uniq();
    this.set("timeframe", timeframes[0]);
    this.set("timeframes", timeframes);
  },

  actions: {
    toggle: function() {
      this.set("dropdown", !this.get("dropdown"));
      if (this.get("dropdown")) {
        var t = this;
        later(function() {
          t.listener();
        }, 200);
      }
    },

    changeTo: function(by) {
      this.set("pickBy", by);
      var repull = this;
      later(function() {
        repull.listener();
      }, 200);
    },

    numberTo: function(i) {
      var max = 365;
      if (this.get("timeframe") == "month") {
        max = 15;
      }
      if (i <= max && i >= 1) {
        i = Number(i);
        this.set("prev", i - 1);
        this.set("current", i);
        var input = document.getElementById("day");
        if (input) {
          input.value = i;
        }
        this.set("next", i + 1);
      } else if (i > max) {
        this.send("numberTo", max);
      } else if (i < 1) {
        this.send("numberTo", 1);
      }
    },

    numberFromInput: function() {
      var i = Number(document.getElementById("day").value);
      this.send("numberTo", i);
    },

    requestRepull: function() {
      var data, message;
      if (this.get("pickBy") == "days") {
        data = { days: this.get("current"), timeframe: this.get("timeframe") };
        message = this.current + " " + this.timeframe + "s";
      } else {
        data = {
          from: document.getElementById("pullStart").value,
          to: document.getElementById("pullEnd").value
        };
        message =
          document.getElementById("pullStart").value +
          " to " +
          document.getElementById("pullEnd").value;
      }
      var filter = "";
      if (this.get("filter") && this.get("filter").length > 0) {
        filter = "?" + this.get("filter");
      }

      this.get("ajax")
        .post(
          "/i2/schedules/" +
            this.get("schedule.integration") +
            "/repull" +
            filter,
          data
        )
        .then(
          response => {
            this.get("toast").toast({ message: "Repulling " + message });
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    timeframeUpdate: function() {
      var timeframe = document.getElementById("timeframe").value;
      this.set("timeframe", timeframe);
      this.send("numberTo", this.get("current"));
    }
  },

  listener: function() {
    var t = this;
    if (document.getElementById("days")) {
      document.getElementById("days").addEventListener("wheel", function(w) {
        var i = 1;
        if (w.deltaY < 0) {
          i = -1;
        }
        t.send("numberTo", t.get("current") + i);
      });
    }
  }
});
