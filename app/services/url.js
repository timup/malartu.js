import Service from '@ember/service';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Service.extend({
  random: service(),
  router: service(),
  pop: computed("router.currentURL", "reload", function() {
    return this.getUrlParam("pop");
  }),
  didInsertElement() {
    this.set('reload', this.random.hex(10));
  },
  getUrlParam(parameter, defaultvalue = null){
    var urlparameter = defaultvalue;
    if(window.location.href.indexOf(parameter) > -1){
      urlparameter = this.getUrlVars()[parameter];
    }
    return urlparameter;
  },
  getUrlVars() {
    var vars = {};
    window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
  },
  removeParam(key) {
    var vars = this.getUrlVars();
    delete vars[key];
    window.history.pushState('',"",this.baseHREF() + "?" + this.as_query(vars));
    this.set("reload", this.random.hex(10));
  },
  setParam(key, value) {
    var vars = this.getUrlVars();
    vars[key] = value;
    window.history.pushState('',"",this.baseHREF() + "?" + this.as_query(vars));
    this.set("reload", this.random.hex(10));
  },
  as_query(object) {
    return Object.keys(object).map(function(key) {
        return key + '=' + object[key]
    }).join('&');
  },
  baseHREF() {
    return window.location.href.split("?")[0];
  },
  reloaded() {
    this.set('reload', this.random.hex(10));
  }
});
