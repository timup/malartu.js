import Component from "@ember/component";
import { computed } from "@ember/object";
import { htmlSafe } from '@ember/string';

export default Component.extend({
  classNames: ["Malartu-TemplateCard"],

  templateDescription: computed("template.description", function() {
    return htmlSafe(this.get("template.description"));
  }),

  templateVideoId: computed("template.videoLink", function() {
    let videoId = this.getYouTubeId(this.get("template.videoLink"));
    return videoId;
  }),

  getYouTubeId(url) {
    // https://gist.github.com/takien/4077195
    url = url ? url.split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/)/) : "";
    return url[2] !== undefined ? url[2].split(/[^0-9a-z_\-]/i)[0] : url[0];
  }
});
