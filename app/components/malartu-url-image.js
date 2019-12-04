import Component from '@ember/component';
import layout from '../templates/components/malartu-url-image';
import { computed } from '@ember/object';
import { task } from "ember-concurrency";

export default Component.extend({
  tagName: '',

  layout,
  /**
   * The URL to fetch the content to display inside the image
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  url: null,

  /**
   * The Class to attach to the img
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  imageClass: null,

  /**
   * The URL to fetch the content to display inside the image as a backup
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  errorImage: null,

  data: computed("url", function() {
    if(this.url){
      return this.get("dataTask").perform(this.url);
    }
  }),

  dataTask: task(function*(url) {
    let data = yield this.request(url).then((d) => {
      return url;
    }, ()=> {
      return null;
    });
    return data;
  }).cancelOn("deactivate"),

  request(url) {
    return new Promise((resolve, reject) => {
      var http = new XMLHttpRequest();   // new HttpRequest instance
      url = url.split("?")[0];
      http.open("GET", url);
      http.onload = function() {
        if(http.status >= 200 && http.status <= 205){
          resolve(http.responseText);
        }else{
          reject({status: http.status, body: http.responseText});
        }
      };
      http.onerror = function() {
        reject({status: 504});
      };
      http.send();
    });
  },
});
