import { Promise } from 'rsvp';
import Service from '@ember/service';
import config from 'malartu-frontend/config/environment';

export default Service.extend({

  url: config.APP.backend,

  leaf: config.APP.leaf,

  request: function(path, params = {}, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }
    if(this.get("filter")){
      var char = "?";
      if(path.includes("?")) { char = "&"; }
      var split = this.get("filter").split("=");
      if(!path.includes(split[0]+"=")){
        path = path + char + this.get("filter");
      }
    }

    return new Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("GET", url+path);
      http.timeout = 120000;
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject({status: http.status, body: JSON.parse(http.responseText)});
        }
      };
      http.onerror = function() {
        reject({status: 504});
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

    if (leaf) { url = this.get("leaf"); }

    params = JSON.stringify(params);
    params = JSON.parse(params);

    if(this.get("filter")){
      var filter = this.get("filter").split("=");
      if(filter.length == 2){
        params[filter[0]] = filter[1];
      }
    }

    return new Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("POST", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject({status: http.status, body: JSON.parse(http.responseText)});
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

    params = JSON.stringify(params);
    params = JSON.parse(params);

    if(this.get("filter")){
      var filter = this.get("filter").split("=");
      if(filter.length == 2){
        params[filter[0]] = filter[1];
      }
    }

    return new Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("PUT", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject({status: http.status, body: JSON.parse(http.responseText)});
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

    params = JSON.stringify(params);
    params = JSON.parse(params);

    if(this.get("filter")){
      var filter = this.get("filter").split("=");
      if(filter.length == 2){
        params[filter[0]] = filter[1];
      }
    }

    return new Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      http.open("DELETE", url+path);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject({status: http.status, body: JSON.parse(http.responseText)});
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

  file: function(path, form, leaf = false) {
    var ajax = this;
    var url = this.get("url");
    if(leaf) { url = this.get("leaf"); }
    if(this.get("filter")){
      var char = "?";
      if(path.includes("?")) { char = "&"; }
      var split = this.get("filter").split("=");
      if(!path.includes(split[0]+"=")){
        path = path + char + this.get("filter");
      }
    }

    var http = new XMLHttpRequest();

    return new Promise((resolve, reject) => {
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(JSON.parse(http.responseText));
        }else{
          reject(JSON.parse(http.responseText));
        }
      };
      http.open("POST", url+path);
      http.setRequestHeader("Malartu-Web-Token", ajax.fetchCookie("malartuToken"));
      http.setRequestHeader("Malartu-Web-Secret", ajax.fetchCookie("malartuSecret"));
      http.send(form);
    });
  },

});
