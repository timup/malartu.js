import Component from '@ember/component';
import ResizeAware from 'ember-resize/mixins/resize-aware';

export default Component.extend(ResizeAware, {
  classNames: ["Malartu-Tabs", "Malartu-Tabs__Measurer"],

  debouncedDidResize(width, height, event) {
    console.log(`Debounced Resize! ${width}x${height}`);
    this.setMeasurements()
  },

  setMeasurements() {
    let measurements = {
      containerWidth: null,
      disclosureWidth: null,
      hiddenTabWidths: [],
    }

    

    this.handleMeasurement(measurements);
  }
});
