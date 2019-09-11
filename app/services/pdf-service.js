import Service from '@ember/service';

export default Service.extend({

  options: null,

  source: null,

  fromHtml(source, options) {
    'use strict';

    options = options || {};
    this.setProperties({options: options, source: source});

    let canvas = this.toCanvas()
    return canvas
  },

  toCanvas() {
    let {options, source} = this;
    if (this.isHtml2CanvasLoaded()) {
      return html2canvas(source, options)
    }
  },

  isHtml2CanvasLoaded() {
    var result = typeof html2canvas !== "undefined";
    if (!result) {
      throw new Error("html2canvas not loaded.");
    }
    return result;
  }
});
