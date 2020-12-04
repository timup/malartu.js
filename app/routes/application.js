import Route from "@ember/routing/route";
import {action} from "@ember/object"

export default class ApplicationRoute extends Route {
  model() {
    this.store.pushPayload({
      consolidations: [
        {
          id: 1,
          name: "Profit And Loss",
          value: "ProfitAndLoss"
        },
        {
          id: 2,
          name: "Balance Sheet",
          value: "BalanceSheet"
        }
      ]
    });
  }

  @action
  refreshRoute() {
    console.log("refreshing route")
    this.refresh()
  }
}