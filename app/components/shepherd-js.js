import Component from '@ember/component';
import { set } from '@ember/object';
export default Component.extend({
  tagName: "",
  didInsertElement: function() {
    var tour = new Shepherd.Tour({
      defaultStepOptions: {
        cancelIcon: { enabled: false },
        classes: 'shepherd-tip',
        scrollTo: { behavior: 'smooth', block: 'center' }
      },
      useModalOverlay: true,
      exitOnEsc: false
    });
    this.set("tour", tour);
    var shepherd = this;
    if(this.step.next) {
      set(this.step, "buttons", [
        {
          text: this.step.nextText || 'Next',
          action() {
            this.next();
            shepherd.onNext();
          }
        }
      ]);
    }
    tour.addStep(this.step);
    tour.start();
  },
  next() {
    this.tour.getCurrentStep.hide();
    this.onNext();
  },
  willDestroyElement: function() {
    this.tour.complete();
  },

});
