import Service from '@ember/service';

export default Ember.Service.extend({
  url: "http://localhost:4000",
  leaf: "http://localhost:3000",
  request: function(path, params = {}, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }

    return new Ember.RSVP.Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("GET", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject(JSON.parse(http.responseText));
        }
      };
      http.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
      http.setRequestHeader("Malartu-Web-Token", ajax.fetchCookie("malartuToken"));
      http.setRequestHeader("Malartu-Web-Secret", ajax.fetchCookie("malartuSecret"));
      http.send(JSON.stringify(params));
    });
  },
  post: function(path, params = {}, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }

    return new Ember.RSVP.Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("POST", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject(JSON.parse(http.responseText));
        }
      };
      http.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
      http.setRequestHeader("Malartu-Web-Token", ajax.fetchCookie("malartuToken"));
      http.setRequestHeader("Malartu-Web-Secret", ajax.fetchCookie("malartuSecret"));
      http.send(JSON.stringify(params));
    });
  },
  put: function(path, params = {}, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }

    return new Ember.RSVP.Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("PUT", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject(JSON.parse(http.responseText));
        }
      };
      http.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
      http.setRequestHeader("Malartu-Web-Token", ajax.fetchCookie("malartuToken"));
      http.setRequestHeader("Malartu-Web-Secret", ajax.fetchCookie("malartuSecret"));
      http.send(JSON.stringify(params));
    });
  },
  delete: function(path, params = {}, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }

    return new Ember.RSVP.Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("DELETE", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject(JSON.parse(http.responseText));
        }
      };
      http.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
      http.setRequestHeader("Malartu-Web-Token", ajax.fetchCookie("malartuToken"));
      http.setRequestHeader("Malartu-Web-Secret", ajax.fetchCookie("malartuSecret"));
      http.send(JSON.stringify(params));
    });
  },
  fetchCookie: function(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return atob(match[2]);
  },

});
