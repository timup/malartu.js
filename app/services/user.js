import Service from "@ember/service";
import { inject as service } from "@ember/service";
import config from "malartu-frontend/config/environment";

export default Service.extend({
  ajax: service(),

  dashboards: service(),

  heap: service(),

  router: service(),

  token: null,

  secret: null,

  loggedIn: false,

  loaded: false,

  filter: null,

  clientId: null,

  notifications: 0,

  accounts: [],

  initializeFromCookie: function() {
    this.setKeys(
      this.fetchCookie("malartuToken"),
      this.fetchCookie("malartuSecret")
    );
    this.isLoggedIn();
    this.setAccoutFromCookies();
    if (!this.get("verified")) {
      this.setUser();
    }
  }.on("init"),

  logIn: function(user) {
    this.setKeys(atob(user.token), atob(user.secret));
    this.set("customer_id", user.email);
    this.set("customer_id", user.customer_id);
    this.setUser().then(() => {

      this.setAccountFilter("client_id=" + this.accounts.firstObject.id)
    });
  },

  setUser: function() {
    let heap = this.get("heap");

    return this.get("ajax")
      .request("/i2/me")
      .then(
        resp => {
          this.userAttrs(resp);
          heap.identify(resp.user.email);
          return { user: this.user, account: this.account };
        },
        e => {
          if (e.status == 402) {
            this.userAttrs(e.body);
            if (
              !window.location.href.includes("/admin/") &&
              !window.location.href.includes("/setup")
            ) {
              this.get("router").transitionTo("plan");
            }
          } else if (e.status == 401) {
            this.deleteCookie("malartuToken");
            this.deleteCookie("malartuSecret");
            if (this.loggedIn) {
              this.router.transitionTo("login", {
                queryParams: { to: window.location.pathname }
              });
            }
            this.set("loggedIn", false);
          } else {
            console.warn(e);
          }
          this.set("loaded", true);
          return { user: this.user, account: this.account };
        }
      );
  },

  addNotification: function(value) {
    this.set("notifications", this.get("notifications") + value);
  },

  userAttrs: function(resp) {
    if (config.APP.environment == "development") {
      console.log(resp);
    }

    this.set("account", resp.account);
    // Don't reset accounts unless needed
    if (
      (this.accounts && this.accounts.length == 0) ||
      JSON.stringify(this.accounts || []) != JSON.stringify(resp.accounts)
    ) {
      this.set("accounts", resp.accounts);
    }
    this.set("user", resp.user);
    this.set("email", resp.account);
    this.set("customer", resp.customer);
    this.set("customer_id", resp.user.customer_id);
    this.set("notifications", resp.notifications);
    this.set("theme", resp.user.theme);
    this.set("loaded", true);
    if (config.APP.environment == "production") {
      var _hsq = (window._hsq = window._hsq || []);
      _hsq.push([
        "identify",
        {
          email: resp.user.email,
          first_name: resp.user.first_name,
          last_name: resp.user.last_name,
          account_name: resp.account.name
        }
      ]);
    }
  },

  deleteCookie: function(token) {
    document.cookie =
      token + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  },

  fetchCookie: function(name) {
    var match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    if (match) return atob(match[2]);
  },

  isLoggedIn: function() {
    if (this.get("token") && this.get("secret")) {
      this.set("loggedIn", true);
    } else {
      this.set("loggedIn", false);
    }
  },

  removeSession: function() {
    this.get("ajax")
      .delete("/i2/me")
      .then(
        r => {
          this.deleteCookie("malartuToken");
          this.deleteCookie("malartuSecret");
          window.location = "/";
        },
        () => {
          this.deleteCookie("malartuToken");
          this.deleteCookie("malartuSecret");
          window.location = "/";
        }
      );
  },

  setAccountFilter: function(filter) {
    this.get("ajax").set("filter", filter);
    this.set("filter", filter);
    if (filter) {
      let clientId = filter.replace("client_id=", "");
      this.set("clientId", clientId);
      document.cookie = "accountFilter=" + btoa(filter) + "; path=/;";
    } else {
      this.set("clientId", null);
      this.deleteCookie("accountFilter");
    }
    this.setUser();
    this.get("dashboards").refresh();
  },

  setAccoutFromCookies: function() {
    var filter = this.fetchCookie("accountFilter");
    if (filter) {
      this.set("filter", filter);
      let clientId = filter.replace("client_id=", "");
      this.set("clientId", clientId);
      this.get("ajax").set("filter", filter);
    }
  },

  setKeys: function(token, secret) {
    this.set("token", token);
    this.set("secret", secret);

    var d = new Date();
    var day = d.getDate();
    d.setDate(day + 5); // Exipes in 5 days
    var expiry = d;
    if (token) {
      document.cookie =
        "malartuToken=" + btoa(token) + "; expires=" + expiry + "; path=/;";
    }
    if (secret) {
      document.cookie =
        "malartuSecret=" + btoa(secret) + "; expires=" + expiry + "; path=/;";
    }
    this.isLoggedIn();
  },

  stringFilter: function() {
    if (this.get("filter")) {
      return this.get("filter");
    } else {
      return "";
    }
  }
});
