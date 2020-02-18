import Component from "@ember/component";
import { computed } from "@ember/object";

/**
 * 
 * 
 * tabs = [
 *  {
 *    id,
 *    content,
 *    panelID
 *  }
 * ]
 * 
 * 
 */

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

  showDisclosure: false,

  tabToFocus: -1,

  disclosureActivatorVisible: computed("visibleTabs", "tabs", function() {
    return this.get("visibleTabs").length < this.get("tabs").length;
  }),

  disclosureTabs: computed("hiddenTabs", function() {
    return this.get("hiddenTabs").map(tabIndex => {
      return this.get("tabs")[tabIndex];
    });
  }),

  hiddenTabToFocus: computed("tabToFocus", function() {
    let hiddenTabs = this.get("hiddenTabs") || [];
    return hiddenTabs.indexOf(this.get("tabToFocus"));
  }),

  tabsToRender: computed("visibleTabs", function() {
    return this.get("visibleTabs")
      .sort((tabA, tabB) => tabA - tabB)
      .map(tabIndex => {
        return this.get("tabs")[tabIndex];
      });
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
    handleBlur(event) {
      console.log("handling blur");
      // If we blur and the target is not another tab, forget the focus position
      if (event.relatedTarget == null) {
        this.set("tabToFocus", -1);
        return;
      }

      const target = event.relatedTarget;

      // If we are going to anywhere other than another tab, lose the last focused tab
      if (
        !target.classList.contains("Malartu-Tabs__Tab") &&
        !target.classList.contains("Malartu-Tabs__Item")
      ) {
        this.set("tabToFocus", -1);
      }
    },

    handleClose() {
      this.set("showDisclosure", false);
    },

    handleFocus(event) {
      const { selected, tabs } = this.getProperties("selected", "tabs");

      // If we are explicitly focusing a non-selected tab, this focuses it
      const target = event.target;

      if (
        target.classList.contains("Malartu-Tabs__Tab") ||
        target.classList.contains("Malartu-Tabs__Item")
      ) {
        let tabToFocus = -1;

        tabs.every((tab, index) => {
          if (tab.id === target.id) {
            tabToFocus = index;
            return false;
          }

          return true;
        });

        this.set("tabToFocus", tabToFocus);
        return;
      }

      if (target.classList.contains("Malartu-Tabs__DisclosureActivator")) {
        return;
      }

      // If we are coming in from somewhere other than another tab, focus the
      // selected tab, and the focus (click) is not on the disclosure activator,
      // focus the selected tab
      if (!event.relatedTarget) {
        this.set("tabToFocus", selected);
        return;
      }

      const relatedTarget = event.relatedTarget;

      if (
        !relatedTarget.classList.contains("Malartu-Tabs__Tab") &&
        !relatedTarget.classList.contains("Malartu-Tabs__Item") &&
        !relatedTarget.classList.contains("Malartu-Tabs__DisclosureActivator")
      ) {
        this.set("tabToFocus", selected);
      }
    },

    handleKeyPress(event) {
      const {
        tabToFocus,
        visibleTabs,
        hiddenTabs,
        showDisclosure
      } = this.getProperties(
        "tabToFocus",
        "visibleTabs",
        "hiddenTabs",
        "showDisclosure"
      );
      const key = event.key;
      const tabsArrayInOrder = showDisclosure
        ? visibleTabs.concat(hiddenTabs)
        : [...visibleTabs];

      let newFocus = tabsArrayInOrder.indexOf(tabToFocus);

      if (key === "ArrowRight" || key === "ArrowDown") {
        newFocus += 1;

        if (newFocus === tabsArrayInOrder.length) {
          newFocus = 0;
        }
      }

      if (key === "ArrowLeft" || key === "ArrowUp") {
        if (newFocus === -1 || newFocus === 0) {
          newFocus = tabsArrayInOrder.length - 1;
        } else {
          newFocus -= 1;
        }
      }

      this.set("tabToFocus", tabsArrayInOrder[newFocus]);
    },

    handleMeasurement(measurements) {
      const { tabs, tabToFocus, selected } = this.getProperties(
        "tabs",
        "tabToFocus",
        "selected"
      );
      const {
        hiddenTabWidths: tabWidths,
        containerWidth,
        disclosureWidth
      } = measurements;

      const { visibleTabs, hiddenTabs } = this.getVisibleAndHiddenTabIndices(
        tabs,
        selected,
        disclosureWidth,
        tabWidths,
        containerWidth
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
      const tab = tabs.find(aTab => aTab.id === id);

      if (tab == null) {
        return;
      }

      const selectedIndex = tabs.indexOf(tab);
      this.set("tabToFocus", selectedIndex);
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
  },

  handleKeyDown(event) {
    const { key } = event;

    if (
      key === "ArrowUp" ||
      key === "ArrowDown" ||
      key === "ArrowLeft" ||
      key === "ArrowRight"
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
});
