import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  user: service(),

  queryParams: ["filter", "pop", "connected"],

  showScheduleAccounts: computed("model.integration", function () {
    return [
      "facebook_ads",
      "freshbooks",
      "google_analytics",
      "instagram",
    ].includes(this.model.integration);
  }),

  dataPulls: computed("model.schedule", function () {
    return [
      {
        archived: false,
        batch: "88aaf0ba-590f-4c67-9a14-223a16c6904a",
        created_at: "2020-06-13T18:38:03",
        date: "2020-06-01",
        id: 214,
        message: null,
        schedule_id: 4,
        status: "enqueued",
        timeframe: "month",
        updated_at: "2020-06-13T18:38:03",
      },
      {
        archived: false,
        batch: "88aaf0ba-590f-4c67-9a14-223a16c6904a",
        created_at: "2020-06-13T18:38:03",
        date: "2020-06-02",
        id: 214,
        message: null,
        schedule_id: 4,
        status: "enqueued",
        timeframe: "month",
        updated_at: "2020-06-13T18:38:03",
      },
      {
        archived: false,
        batch: "88aaf0ba-590f-4c67-9a14-223a16c6904a",
        created_at: "2020-06-13T18:38:03",
        date: "2020-06-02",
        id: 214,
        message: null,
        schedule_id: 4,
        status: "enqueued",
        timeframe: "month",
        updated_at: "2020-06-13T18:38:03",
      },
      {
        archived: false,
        batch: "35705e41-a0e3-4c80-a734-15ec80b44d9b",
        created_at: "2020-06-13T18:54:17",
        date: "2020-06-01",
        id: 50628,
        message: { stats: { metrics: 121 } },
        schedule_id: 2,
        status: "complete",
        timeframe: "month",
        updated_at: "2020-06-13T18:54:44",
      },
    ];
  }),
});
