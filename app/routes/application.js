import Route from "@ember/routing/route";

export default Route.extend({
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
});