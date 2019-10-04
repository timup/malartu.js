import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({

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
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev"
        }
      : {};

    let paginationOptions = this.pagination
      ? {
          el: ".swiper-pagination"
        }
      : {};

    return { 
      navigation: navigationOptions, 
      pagination: paginationOptions 
    };
  })
});
