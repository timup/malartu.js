import ApplicationAdapter from "./application";
import TemplateBuildError from './template-build-error';

export default ApplicationAdapter.extend({
  handleResponse(status) {
    if (424 === status) {
      return new TemplateBuildError();
    }
    return this._super(...arguments);
  }
});
