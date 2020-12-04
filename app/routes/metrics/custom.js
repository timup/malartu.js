import Route from '@ember/routing/route';

export default class MetricsCustomRoute extends Route {
  
  model() {
    return {type: "custom"};
  }
}
