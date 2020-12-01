import Ember from 'ember';
import Component from '@ember/component';
import { computed, get, set } from '@ember/object';
import { inject as service } from '@ember/service';
import { next } from '@ember/runloop';
import { assert } from '@ember/debug';
import layout from '../templates/components/malartu-video';

const { Logger, } = Ember;

export default Component.extend({
  wistia: service(),

  layout,

  matcher: null,

  email: null,

  popover: false,

  classNames: ['Malartu-Video'],

  classNameBindings: ['isPlaying'],

  height: "315",

  hideVideo: false,

  url: null,

  width: "560",

  videoInitialize() {},

  isPlaying: computed('matcher', function() {
    let wistia = this.wistia;
    return wistia.getCurrentlyPlaying() === this.matcher;
  }),

  init() {
    this._super(...arguments);
    let wistia = this.wistia;
    let email = this.email;
    let matcher = this.matcher;

    if (matcher) {
      set(this, 'currentMatcher', matcher);
      wistia.addVideo(matcher, email);
    }
  },

  didReceiveAttrs() {
    this._super(...arguments);
  },

  didUpdateAttrs() {
    let matcher = this.matcher;

    if (matcher && matcher !== this.currentMatcher) {
      this._rerenderWistiaVideo(matcher);
    }
    
    this._super(...arguments);
  },

  didRender() {
    let videoInitialize = this.videoInitialize;
    let wistia = this.wistia;
    let matcher = this.matcher;

    if (matcher) {
      wistia.getVideo(matcher).then((video) => {
        videoInitialize(video, matcher);
      }).catch((error) => {
        Logger.log(error.msg);
      });
    }
  },

  _rerenderWistiaVideo(newMatcher) {
    set(this, 'currentMatcher', newMatcher);
    set(this, 'hideVideo', true);
    next(() => {
      set(this, 'hideVideo', false);
    });
  }
});