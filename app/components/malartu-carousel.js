import Component from "@ember/component";
import { computed } from "@ember/object";
import layout from '../templates/components/malartu-carousel';

export default Component.extend({
  layout,

  classNames: ["Malartu-Carousel"],

  /**
   * Display carousel navigation arrows
   *
   * @property navigation
   * @public
   * @type {boolean}
   * @default true
   */
  navigation: true,

  /**
   * Display carousel pagination indicators
   *
   * @property pagination
   * @public
   * @type {boolean}
   * @default true
   */
  pagination: true,

  swiperOptions: computed("navigation", "pagination", function() {
    let navigationOptions = this.navigation
      ? {
          nextEl: ".Malartu-Carousel--Button__next",
          prevEl: ".Malartu-Carousel--Button__previous"
        }
      : {};

    let paginationOptions = this.pagination
      ? {
          el: ".swiper-pagination"
        }
      : {};

    return {
      autoHeight: true,
      grabCursor: true,
      // allowTouchMove: false,
      navigation: navigationOptions,
      pagination: paginationOptions,
      

    };
  })
});
