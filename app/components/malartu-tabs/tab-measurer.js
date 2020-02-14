import Component from '@ember/component';
import ResizeAware from 'ember-resize/mixins/resize-aware';

export default Component.extend(ResizeAware, {
  classNames: ["Malartu-Tabs", "Malartu-Tabs__Measurer"],

  debouncedDidResize(width, height, evt) {
    console.log(`Debounced Resize! ${width}x${height}`);
  }
});
