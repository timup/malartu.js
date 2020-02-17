import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  /**
   * Index of selected tab
   *
   * @property selected
   * @public
   * @type {Number}
   * @default: null
   */
  selected: null,

  /**
   * List of tabs
   *
   * @property tabs
   * @public
   * @type {Array}
   * @default: null
   */
  tabs: null,

  /**
   * Fit tabs to container
   *
   * @property fitted
   * @public
   * @type {boolean}
   * @default: false
   */
  fitted: false,

  /**
   * Callback when tab is selected
   *
   * @property onSelect
   * @public
   * @type {Function}
   * @default no-op
   */
  onSelect() {},

  disclosureWidth: 0,

  containerWidth: Infinity,

  tabWidths: null,

  visibleTabs: null,

  hiddenTabs: null,

  showDisclosure: true,

  tabToFocus: -1,

  hiddenTabToFocus: computed("tabToFocus", function() {
    let hiddenTabs = this.get("hiddenTabs") || [];
    return hiddenTabs.indexOf(this.get("tabToFocus"));
  }),

  tabsToRender: computed("visibleTabs", function(){
    return this.get("visibleTabs").map(tabIndex => {
      return this.get("tabs")[tabIndex];
    })
  }),

  init() {
    this._super(...arguments);
    const { visibleTabs, hiddenTabs } = this.getVisibleAndHiddenTabIndices(
      this.get("tabs") || [],
      this.get("selected"),
      this.get("disclosureWidth"),
      this.get("tabWidths") || [],
      this.get("containerWidth")
    );
    this.setProperties({ visibleTabs: visibleTabs, hiddenTabs: hiddenTabs });
  },

  actions: {
    handleBlur(event) {},

    handleFocus(event) {},

    handleKeyDown(event) {},

    handleKeyPress(event) {},

    handleKeyUp(event) {},

    handleMeasurement(measurements) {
      const {tabs, tabToFocus, selected} = this.getProperties(
        "tabs",
        "tabToFocus",
        "selected"
      );
      const {
        hiddenTabWidths: tabWidths,
        containerWidth,
        disclosureWidth,
      } = measurements;

      const {visibleTabs, hiddenTabs} = this.getVisibleAndHiddenTabIndices(
        tabs,
        selected,
        disclosureWidth,
        tabWidths,
        containerWidth,
      );

      this.setProperties({
        tabToFocus: tabToFocus === -1 ? -1 : selected,
        visibleTabs: visibleTabs,
        hiddenTabs: hiddenTabs,
        disclosureWidth: disclosureWidth,
        containerWidth: containerWidth,
        tabWidths: tabWidths
      });
    },

    handleTabClick(id) {
      const { tabs, onSelect } = this.getProperties("tabs", "onSelect");
      const tab = tabs.find((aTab) => aTab.id === id);

      if (tab == null) {
        return;
      }

      const selectedIndex = tabs.indexOf(tab);
      onSelect(selectedIndex);
    }
  },

  getVisibleAndHiddenTabIndices(
    tabs,
    selected,
    disclosureWidth,
    tabWidths,
    containerWidth
  ) {
    const sumTabWidths = tabWidths.reduce((sum, width) => sum + width, 0);
    const arrayOfTabIndices = tabs.map((_, index) => {
      return index;
    });

    const visibleTabs = [];
    const hiddenTabs = [];

    if (containerWidth > sumTabWidths) {
      visibleTabs.push(...arrayOfTabIndices);
    } else {
      visibleTabs.push(selected);

      let tabListWidth = tabWidths[selected];

      arrayOfTabIndices.forEach(currentTabIndex => {
        if (currentTabIndex !== selected) {
          const currentTabWidth = tabWidths[currentTabIndex];

          if (
            tabListWidth + currentTabWidth >
            containerWidth - disclosureWidth
          ) {
            hiddenTabs.push(currentTabIndex);
            return;
          }

          visibleTabs.push(currentTabIndex);
          tabListWidth += currentTabWidth;
        }
      });
    }

    return {
      visibleTabs,
      hiddenTabs
    };
  }
});
