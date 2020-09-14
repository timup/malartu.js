import ApplicationSerializer from "./application";

export default ApplicationSerializer.extend({
  keyForRelationship(key, relationship) {
    return key + "_id";
  },

  normalizeResponse(store, primaryModelClass, payload) {
    let { cached, cachedAt, theme, view } = payload;

    payload.dashboard.cached = cached;
    payload.dashboard.cachedAt = cachedAt;
    payload.dashboard.theme = theme;
    payload.dashboard.view = view;

    return this._super(...arguments);
  }
});
