import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, set } from "@ember/object";
import { scheduleOnce } from "@ember/runloop";
import { isEqual } from "@ember/utils";
import { assign } from "@ember/polyfills";

import ContextBoundEventListenersMixin from "ember-lifeline/mixins/dom";
import ContextBoundTasksMixin from "ember-lifeline/mixins/run";

import {
  measureColumn,
  getPrevAndCurrentColumns
} from "../utils/data-table";

function elementLookup(selector) {
  return computed(function() {
    return this.element.querySelector(selector);
  });
}

/**
 * Malartu consolidate table component.
 */
export default Component.extend(
  ContextBoundEventListenersMixin,
  ContextBoundTasksMixin,

  {
    classNames: ["Malartu-Consolidate"],

    classNameBindings: [
      "collapsed:Malartu-Consolidate--collapsed",
      "isGrouping:Malartu-Consolidate--grouping"
    ],

    ajax: service(),

    grouping: service(),

    random: service(),

    spacer: service(),

    store: service(),

    user: service(),

    editing: [],

    steps: [],

    filter: "",

    showGroupTitles: false,

    /**
     * @property collapsed
     * @type {boolean}
     * @default false
     * @private
     */
    collapsed: false,

    /**
     * @property columnVisibilityData
     * @type {Object[]}
     * @private
     */
    columnVisibilityData: null,

    /**
     * @property currentColumn
     * @type {Object}
     * @private
     */
    currentColumn: null,

    /**
     * @property dataTable
     * @type {HTMLElement}
     * @private
     */
    dataTable: elementLookup(".Malartu-Consolidate").readOnly(),

    /**
     * @property isScrolledFarthestLeft
     * @type {Boolean}
     * @private
     */
    isScrolledFarthestLeft: true,

    /**
     * @property isScrolledFarthestRight
     * @type {Boolean}
     * @private
     */
    isScrolledFarthestRight: false,

    /**
     * @property preservedScrollPosition
     * @type {Object}
     * @private
     */
    preservedScrollPosition: null,

    /**
     * @property previousColumn
     * @type {Object}
     * @private
     */
    previousColumn: null,

    /**
     * @property scrollContainer
     * @type {HTMLElement}
     * @private
     */
    scrollContainer: elementLookup(
      ".Malartu-Consolidate__ScrollContainer"
    ).readOnly(),

    /**
     * @property table
     * @type {HTMLElement}
     * @private
     */
    table: elementLookup(".Malartu-Consolidate__Table").readOnly(),

    isGrouping: computed("mode", function() {
      return this.mode === "grouping";
    }),

    sortedCustomMetrics: computed(
      "reloadSort",
      "customMetrics.{[],@each}",
      "customMetrics.@each.{topLevel,order}",
      function() {
        var cms = this.customMetrics || [];
        return cms
          .filter(function(cm) {
            return cm.topLevel;
          })
          .sortBy("order");
      }
    ),

    order: computed(
      "uniqueOrdering",
      "customMetrics.{[],@each}",
      "customMetrics.@each.{topLevel,order}",
      function() {
        let topLevelOrders = this.customMetrics
          ? this.customMetrics
              .filter(metric => {
                return metric.topLevel;
              })
              .map(metric => {
                return metric.order;
              })
          : null;

        return topLevelOrders;
      }
    ),

    uniqueOrdering: computed(
      "sortedCustomMetrics",
      "customMetrics.{[],@each}",
      "customMetrics.@each.{topLevel,order}",
      function() {
        let topLevelOrders = this.customMetrics
          .filter(metric => {
            return metric.topLevel;
          })
          .map(metric => {
            return metric.order;
          });
        let uniqueOrders = new Set(topLevelOrders);

        console.log(
          "unique order: ",
          topLevelOrders.length === uniqueOrders.size
        );

        console.log("order: ", this.order)

        return topLevelOrders.length === uniqueOrders.size;
      }
    ),

    addEventHandlers() {
      this.addEventListener(window, "resize", this.handleResize);
      this.addEventListener(window, "scroll", this.scrollListener, {
        capture: true
      });
    },

    calculateColumnVisibilityData(collapsed) {
      let { table, scrollContainer, dataTable } = this;
      if (collapsed && table && scrollContainer && dataTable) {
        let headerCells = table.querySelectorAll("[data-malartu-header-cell]");
        let collapsedHeaderCells = Array.from(headerCells).slice(1);
        let fixedColumnWidth = headerCells[0].offsetWidth;
        let firstVisibleColumnIndex = collapsedHeaderCells.length - 1;
        let tableLeftVisibleEdge =
          scrollContainer.scrollLeft + fixedColumnWidth;
        let tableRightVisibleEdge =
          scrollContainer.scrollLeft + dataTable.offsetWidth;
        let tableData = {
          fixedColumnWidth,
          firstVisibleColumnIndex,
          tableLeftVisibleEdge,
          tableRightVisibleEdge
        };
        let columnVisibilityData = collapsedHeaderCells.map(
          measureColumn(tableData)
        );
        let lastColumn = columnVisibilityData[columnVisibilityData.length - 1];
        return assign(
          {
            fixedColumnWidth,
            columnVisibilityData,
            isScrolledFarthestLeft: tableLeftVisibleEdge === fixedColumnWidth,
            isScrolledFarthestRight:
              lastColumn.rightEdge <= tableRightVisibleEdge
          },
          getPrevAndCurrentColumns(tableData, columnVisibilityData)
        );
      }
      return {
        columnVisibilityData: [],
        previousColumn: undefined,
        currentColumn: undefined
      };
    },

    debouncedHandleResize() {
      let { table, scrollContainer } = this;

      let collapsed = false;

      if (table && scrollContainer) {
        collapsed = table.scrollWidth > scrollContainer.clientWidth;
        scrollContainer.scrollLeft = 0;
      }

      this.setProperties(
        assign(
          {
            collapsed
          },
          this.calculateColumnVisibilityData(collapsed)
        )
      );

      scheduleOnce("afterRender", () => {
        this.setScrollPosition();
      });
    },

    handleResize() {
      // This is needed to replicate the React implementation's `@debounce` decorator.
      this.debounceTask("debouncedHandleResize", 0);
    },

    resetScrollPosition() {
      let scrollContainer = this.scrollContainer;
      if (scrollContainer) {
        let { left, top } = this.preservedScrollPosition;
        if (left) {
          scrollContainer.scrollLeft = left;
        }
        if (top) {
          window.scrollTo(0, top);
        }
      }
    },

    setScrollPosition() {
      scheduleOnce("afterRender", this, this.resetScrollPosition);
    },

    scrollListener() {
      if (this.isDestroying || this.isDestroyed) {
        return;
      }
      this.setProperties(
        this.calculateColumnVisibilityData(this.collapsed)
      );
    },

    init() {
      this._super(...arguments);

      this.setProperties({
        columnVisibilityData: [],
        preservedScrollPosition: {}
      });
    },

    didInsertElement() {
      this._super(...arguments);
      this.handleResize();
      this.addEventHandlers();
      this.set("editing", []);
    },

    didUpdateAttributes() {
      this._super(...arguments);
      if (isEqual(this.oldAttrs, this.attrs)) {
        return;
      }
      this.handleResize();
      this.set("oldAttrs", this.attrs);
    },

    actions: {
      addAsCustomMetric: function(metric, index) {
        var last = this.sortedCustomMetrics.sortBy("order")[
          this.sortedCustomMetrics.length - 1
        ] || { order: 0 };
        var formula = [];
        for (var i = 0; i < this.clients.length; i++) {
          if (index == i) {
            var client = this.clients.objectAt(i);
            formula.pushObject({
              id: metric.id,
              name: client.name + " " + metric.name,
              type: "metric"
            });
          } else {
            formula.pushObject({
              name: "0",
              type: "number"
            });
          }
        }
        var customMetric = {
          name: metric.name,
          function: "sum",
          formula: formula,
          order: last.order + 1
        };
        this.create(customMetric);
      },

      addClient: function() {
        this.set("addingClient", !this.addingClient);
      },

      createCustomMetric: function() {
        var last = this.sortedCustomMetrics.sortBy("order")[
          this.sortedCustomMetrics.length - 1
        ] || { order: 0 };
        var customMetric = {
          name: "",
          function: "sum",
          formula: [],
          order: last.order + 1
        };
        this.create(customMetric);
      },

      forClient: function(client) {
        this.set("editingClient", client);
        this.spacer.setHeight();
      },

      // Move Editing metrics into metric
      // metric - can be null for top level
      moveTo: function(metric, popover) {
        // Remove any mappings to it.
        if (metric) {
          set(
            metric,
            "formula",
            metric.formula.filter(function(m) {
              return m.type == "custom";
            })
          );
        }
        // Move To
        this.grouping.moveTo(
          metric,
          this.editing,
          this.customMetrics,
          "consolidate=" + this.filter
        );
        this.set("reloadSort", this.random.hex(10));
        this.set("editing", []);

        popover.close();
      },

      moveDown: function(metric) {
        this.grouping.moveDown(
          metric,
          this.sortedCustomMetrics,
          "consolidate=" + this.filter
        );
        this.set("reloadSort", this.random.hex(10));
      },

      moveUp: function(metric) {
        this.grouping.moveUp(
          metric,
          this.sortedCustomMetrics,
          "consolidate=" + this.filter
        );
        this.set("reloadSort", this.random.hex(10));
      },

      navigateTable(direction) {
        let {
          currentColumn,
          previousColumn,
          fixedColumnWidth,
          scrollContainer
        } = this;

        if (!currentColumn || !previousColumn || !fixedColumnWidth) {
          return;
        }

        if (scrollContainer) {
          scrollContainer.scrollLeft =
            direction === "right"
              ? currentColumn.rightEdge - fixedColumnWidth
              : previousColumn.leftEdge - fixedColumnWidth;

          // TODO: use run loop instead of `requestAnimationFrame` here?
          requestAnimationFrame(() => {
            if (this.isDestroying || this.isDestroyed) {
              return;
            }

            this.setProperties(
              this.calculateColumnVisibilityData(this.collapsed)
            );
          });
        }
      },

      removeCustomMetric: function(customMetric) {
        let didCancel = this.grouping.delete(customMetric);

        if (!didCancel) {
          let index = this.customMetrics.indexOf(customMetric);
          let shift = 0;

          customMetric.formula.forEach((formulaMetric, index) => {
            let metric = this.customMetrics.find(metric => {
              return Number(metric.id) === Number(formulaMetric.id);
            });

            if (metric) {
              set(metric, "topLevel", true);
              set(metric, "name", formulaMetric.name);
              set(metric, "order", customMetric.order + index);
              shift++;
            }
          });

          this.customMetrics.removeObject(customMetric);

          if (!this.uniqueOrdering) {
            let shiftedMetrics = this.customMetrics.slice(index + shift);

            shiftedMetrics.forEach(metric => {
              set(metric, "order", metric.order + shift);
            });
          }
        }
      },

      setEditingCM: function(customMetric) {
        this.set("editingCustomMetric", customMetric);
      },

      toggleGroupTitles: function() {
        this.set("showGroupTitles", !this.showGroupTitles);
      },

      toggleMetricEditing: function(metric) {
        var included = this.editing.filter(function(m) {
          return m.id == metric.id && m.type == metric.type;
        })[0];
        if (included) {
          this.editing.removeObject(included);
        } else {
          this.editing.pushObject(metric);
        }
      },

      updateCustomMetric: function(customMetric, forClient, metric) {
        var formula = [];
        for (var i = 0; i < this.clients.length; i++) {
          var client = this.clients.objectAt(i);
          if (client.id == forClient.id) {
            formula.pushObject({
              id: Number(metric.id),
              name: metric.name,
              type: "metric"
            });
          } else {
            var element = document.getElementById(
              "formula" + client.id + "m" + customMetric.id
            );
            if (element && Number(element.getAttribute("data-id")) > 0) {
              formula.pushObject({
                id: Number(element.getAttribute("data-id")),
                name: element.getAttribute("data-name"),
                type: "metric"
              });
            } else {
              formula.pushObject({
                name: "0",
                type: "number"
              });
            }
          }
        }
        set(customMetric, "formula", formula);
        this.save(customMetric);
      },

      updateName: function(customMetric, value) {
        let storeMetric = this.store.peekRecord(
          "custom-metric",
          customMetric.id
        );
        let data = {};

        if (storeMetric) {
          data = {
            name: value ? value : storeMetric.name,
            function: storeMetric.function,
            formula: storeMetric.formula
          };
        } else {
          data = {
            name: value ? value : customMetric.name,
            function: customMetric.function,
            formula: customMetric.formula
          };
        }

        this.ajax
          .put(
            "/i2/custom_metrics/" +
              customMetric.id +
              "?consolidate=" +
              this.filter,
            data
          )
          .then(
            response => {
              set(customMetric, "name", response.custom_metric.name);
            },
            () => {}
          );
      },

      saveMetric: function(metric) {
        this.save(metric);
      }
    },

    create: function(customMetric) {
      this.ajax
        .post(
          "/i2/custom_metrics?consolidate=" + this.filter,
          customMetric
        )
        .then(
          response => {
            var customMetric = response.custom_metric;
            customMetric.topLevel = true;
            this.store.pushPayload("customMetric", {
              customMetric: customMetric
            });
            this.customMetrics.pushObject(customMetric);
          },
          () => {}
        );
    },

    save: function(customMetric) {
      this.grouping.save(
        customMetric,
        "consolidate=" + this.filter
      );
      this.set("reloadUnmapped", this.random.hex(10));
      // this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?, customMetric).then((response) => {
      //   set(customMetric, "formula", response.custom_metric.formula);
      //   set(customMetric, "formulaString", response.custom_metric.formulaString);
      //   this.set("reloadUnmapped", this.get("random").hex(10));
      // }, ()=> {
      // });
    }
  }
);
