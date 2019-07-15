import Service from '@ember/service';
import { inject as service } from '@ember/service';

export default Service.extend({
  dashboards: service(),
  ajax: service(),
  token: null,
  secret: null,
  loggedIn: false,
  loaded: false,
  filter: null,
  initializeFromCookie: function() {
    this.setKeys(this.fetchCookie('malartuToken'), this.fetchCookie('malartuSecret'));
    this.isLoggedIn();
    this.setAccoutFromCookies();
    if(!this.get("verified")){ this.setUser(); }
  }.on('init'),
  logIn: function(user) {
    this.setKeys(atob(user.token), atob(user.secret));
    this.set("customer_id", user.email);
    this.set("customer_id", user.customer_id);
    this.setUser();
  },
  setUser: function() {
    this.get('ajax').request('/i2/me').then((resp) => {
      console.log(resp);
      this.set("account", resp.account);
      this.set("accounts", resp.accounts);
      this.set("user", resp.user);
      this.set("email", resp.account);
      this.set("customer", resp.customer);
      this.set("customer_id", resp.user.customer_id);
      this.set("theme", resp.user.theme);
      this.set("loaded", true);
    }, ()=> {
      this.set("loaded", true);
    });
  },
  deleteCookie: function(token) {
    document.cookie = token+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  },
  fetchCookie: function(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return atob(match[2]);
  },
  isLoggedIn: function() {
    if(this.get('token') && this.get('secret')){
      this.set('loggedIn', true);
    }else{
      this.set('loggedIn', false);
    }
  },
  removeSession: function() {
    this.get("ajax").delete("/i2/me").then((r) => {
      console.log(r);
      this.deleteCookie("malartuToken");
      this.deleteCookie("malartuSecret");
      window.location = "/";
    }, ()=> {
      this.deleteCookie("malartuToken");
      this.deleteCookie("malartuSecret");
    });
  },
  setAccountFilter: function(filter) {
    this.set("filter", filter);
    this.get("ajax").set("filter", filter);
    if(filter){
      document.cookie = "accountFilter="+btoa(filter)+"; path=/;";
    }else{
      this.deleteCookie("accountFilter");
    }
    this.setUser();
    this.get("dashboards").fetch();
  },
  setAccoutFromCookies: function() {
    var filter = this.fetchCookie("accountFilter");
    if(filter) {
      this.set("filter", filter);
      this.get("ajax").set("filter", filter);
    }
  },
  setKeys: function(token, secret) {
    this.set('token', token);
    this.set('secret', secret);

    var d = new Date();
    var day = d.getDate();
    d.setDate(day + 5); // Exipes in 5 days
    var expiry = d;
    if(token) {
      document.cookie = "malartuToken="+btoa(token)+"; expires="+expiry+"; path=/;";
    }
    if(secret) {
      document.cookie = "malartuSecret="+btoa(secret)+"; expires="+expiry+"; path=/;";
    }
    this.isLoggedIn();
  },
  stringFilter: function() {
    if(this.get("filter")){
      return this.get("filter");
    }else{
      return "";
    }
  },
});
