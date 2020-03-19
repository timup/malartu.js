import Component from "@ember/component";
import { later } from "@ember/runloop";
import { inject as service } from "@ember/service";
import { observer, computed } from "@ember/object";

import Chart from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import * as ChartAnnotation from "chartjs-plugin-annotation";

import Tokens from "../../../utils/malartu-tokens/index.common";
import truncateString from "../../../utils/truncate-string";

// DataLabels registers globally, so unregister first to use in specific instances
Chart.plugins.unregister(ChartDataLabels);

export default Component.extend({
  dateDisplay: service(),

  user: service(),

  print: false,

  didInsertElement: function() {
    this.run();
  },

  chartHeight: computed("object.size", function() {
    return this.print ? 600 : 300;
  }),

  chartHeightLarge: computed("object.size", function() {
    return this.print ? 800 : 450;
  }),

  chartId: computed("object.id", function() {
    return `chart${this.get("object.id")}${this.print ? "-print" : ""}`;
  }),

  changes: observer(
    "objectData.rows.length",
    "object.updated",
    "object.kind",
    "object.size",
    "object.barType",
    "object.lineType",
    "object.numberType",
    function() {
      this.run();
    }
  ),

  goal: computed("objectGoals", function() {
    if (
      this.objectGoals &&
      this.objectGoals.length === 1 &&
      this.object.rows.length === 1
    ) {
      let goal = this.objectGoals.firstObject;
      return this.object.display_increment === goal.displayIncrement
        ? goal
        : null;
    } else {
      return null;
    }
  }),

  objectRows: computed(
    "object",
    "object.rows.length",
    "objectData",
    function() {
      if (!this.object.topX || this.object.topX <= 0) {
        return this.object.rows;
      } else {
        var topX = this.object.topX;
        var objectRows = this.object.rows;
        var rows = this.objectData.rows
          .sort(function(r, z) {
            return r.values[0].value - z.values[0].value;
          })
          .reverse()
          .slice(0, topX)
          .map(function(r) {
            return objectRows.filter(function(oR) {
              return r.id == oR.id;
            })[0];
          });
        return rows;
      }
    }
  ),

  objectMaxValue: computed("objectData", function() {
    let values = this.objectData.rows.flatMap(function(row) {
      return row.values.map(function(value) {
        return value.value;
      });
    });
    return Math.max(...values);
  }),

  run: function() {
    var chart = this;
    var colors = this.get("user.theme.rgb.charts");
    var colorCount = colors.length;
    var type = chart.chartJSType(chart.get("object"), chart.get("object"));
    var datasets = [];
    var rows = this.objectRows.filter(function(row) {
      return row.metric.metric_id !== null;
    });
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var data = chart.get("objectData.rows").filter(function(r) {
        return r.id == row.id;
      })[0];
      var colorInt = i % colorCount;
      var set = {
        label: row.name,
        type: chart.chartJSType(row, chart.get("object")) || type,
        data: data.values.mapBy("value"),
        backgroundColor: colors[colorInt],
        borderColor: colors[colorInt],
        dates: data.values.mapBy("date"), // Used in the callback for correct date
        showLine: true
      };

      this.changeFor(chart, row, set);
      datasets.pushObject(set);

      if (row.nextTo && data.nextTo) {
        for (var j = 0; j < row.nextTo.length; j++) {
          var nextTo = row.nextTo[j];

          var name = nextTo.name;
          if (nextTo.budget) {
            name += " Budget";
          }
          var nextToChart = {
            label: name,
            type: chart.chartJSType(row, chart.get("object")) || type,
            data: data.values.map(function(v) {
              return v.nextTo[j];
            }),
            backgroundColor: colors[colorInt].replace(", 1)", ", 0.6)"),
            borderColor: colors[colorInt].replace(", 1)", ", 0.6)"),
            dates: data.values.map(function(v) {
              return v.nextToDate[j];
            }), // Used in the callback for correct date
            showLine: true
          };
          this.changeFor(chart, row, nextToChart);
          datasets.pushObject(nextToChart);
        }
      }
    }
    var labels = chart.get("objectData.dates");
    // Pie Charts only show "total"
    if (this.get("object.kind") == "pie") {
      labels = datasets.map(function(set) {
        return set.label;
      });
      datasets = [
        {
          data: datasets.map(function(set) {
            return set.data[0];
          }),
          labels: datasets.map(function(set) {
            return set.label;
          }),
          backgroundColor: datasets.map(function(set) {
            return set.backgroundColor;
          }),
          borderColor: datasets.map(function(set) {
            return set.borderColor;
          })
        }
      ];
    }
    later(function() {
      // Destroy Existing Chart
      if (chart.get("chart")) {
        chart.get("chart").destroy();
      }
      // Create Chart
      chart.chartIt(labels, datasets);
    }, 200);
  },

  chartJSType: function(object, parent) {
    var objectKind = object.kind || parent.kind;
    if (parent.kind == "bar") {
      if (parent.barType == "horizontalBar") {
        return "horizontalBar";
      } else {
        if (object.chartType == "line") {
          return "line";
        } else {
          return "bar";
        }
      }
    } else if (objectKind == "line") {
      return "line";
    } else if (objectKind == "stacked") {
      return "bar";
    } else if (objectKind == "pie") {
      return "doughnut";
    } else if (objectKind == "scatter") {
      return "line";
    }
  },

  chartIt: function(labels, datasets) {
    var opts = this.options(this.get("object.kind"));
    var ctx = document.getElementById(this.chartId);
    let chartOptions = {
      plugins:
        this.object.showDataLabels || this.object.showAxisLabels
          ? [ChartAnnotation, ChartDataLabels]
          : [ChartAnnotation],
      type: this.chartJSType(this.get("object"), this.get("object")),
      data: {
        labels: labels,
        datasets: datasets
      },
      options: opts
    };

    var chart = new Chart(ctx, chartOptions);
    this.set("chart", chart);
  },

  changeFor: function(chart, row, set) {
    if (chart.get("object.kind") == "scatter") {
      set.pointStyle = "circle";
      set.showLine = false;
      set.pointRadius = 3;
      set.pointBorderWidth = 3;
      set.pointHoverRadius = 3;
      set.pointHoverBorderWidth = 3;
      set.pointBorderColor = null;
    } else if (chart.get("object.kind") == "line") {
      if (row.lineType.includes("straight")) {
        set.lineTension = 0;
      }
      if (!row.lineType.includes("Solid")) {
        set.backgroundColor = "rgba(255,255,255, 0)";
      }
    } else if (chart.get("object.kind") == "bar" && row.chartType == "line") {
      set.backgroundColor = "rgba(255,255,255, 0)";
    }
  },

  dataLabelOptions() {
    return {
      align: "end",
      anchor: "end",
      backgroundColor: Tokens.colorSkyLighter,
      borderColor: Tokens.colorSkyBase,
      borderRadius: 2,
      borderWidth: 1.5,
      color: Tokens.colorInkLighter,
      display: function(context) {
        let index = context.dataIndex;
        let value = context.dataset.data[index];
        return value !== 0; // display labels for all but 0 values
      },
      font: {
        size: this.print ? 20 : 10
      },
      padding: 2
    };
  },

  metricValueLabelOptions: function() {
    let self = this;
    let options = {
      ...self.dataLabelOptions(),
      formatter: function(value) {
        let valueWithDecimalPlaces = self.numberWithDecimalPlaces(
          value,
          self.object.decimalPlaces
        );
        return self.numberTextWithType(
          valueWithDecimalPlaces,
          self.object.numberType
        );
      }
    };

    switch (this.object.kind) {
      case "pie":
        options = {
          ...options,
          align: "end",
          anchor: "center",
          formatter: function(value, context) {
            return `${context.chart.data.labels[context.dataIndex]}\n${value}`;
          },
          textAlign: "center"
        };
        break;
      default:
        break;
    }

    if (this.object.barType === "horizontalBar") {
      options = {
        ...options
        // clamp: true
      };
    }

    return options;
  },

  axisNameLabelOptions() {
    return {
      ...this.dataLabelOptions(),
      labels: {
        label: {
          align: "start",
          anchor: "start",
          backgroundColor: null,
          borderColor: null,
          borderWidth: 2,
          clamp: !this.object.beginAtZero,
          color: "#666",
          font: {
            size: this.print ? 24 : 12
          },
          formatter: function(value, context) {
            return truncateString(context.dataset.label, 20);
          },
          offset: 4,
          padding: 2
        }
      }
    };
  },

  axisDateLabelOptions() {
    let self = this;
    let options = {
      ...self.dataLabelOptions(),
      labels: {
        dates: {
          align: 105,
          anchor: "start",
          backgroundColor: null,
          borderWidth: 0,
          clamp: !self.object.beginAtZero,
          color: "#666",
          font: {
            size: this.print ? 22 : 11
          },
          formatter: function(value, context) {
            return self.dateDisplay.dateFor(
              context.dataset.dates[context.dataIndex],
              self.object
            );
          },
          offset: -2,
          rotation: -30
        }
      }
    };

    if (this.object.barType === "horizontalBar") {
      options.labels.dates = {
        ...options.labels.dates,
        align: "start",
        rotation: 0,
        offset: 4
      };
    }

    return options;
  },

  axisLabelOptions() {
    let options = {
      ...(this.object.axisLabelType === "name"
        ? this.axisNameLabelOptions()
        : this.axisDateLabelOptions())
    };
    if (this.object.showDataLabels) {
      options.labels.value = this.metricValueLabelOptions();
    }

    return options;
  },

  goalAnnotationOptions() {
    const goal = this.get("goal");
    const showGoal = this.get("object.showGoal");

    let labelOptions = {
      cornerRadius: 3,
      fontSize: 10,
      position: "left",
      enabled: true,
      xPadding: 4,
      yPadding: 4
    };

    if (goal && showGoal) {
      return [
        {
          type: "line",
          mode: "horizontal",
          scaleID: "y-axis-0",
          value: goal.red,
          borderColor: "rgb(191, 7, 17)", // color red, dark
          borderWidth: 1.3,
          borderDash: [4, 4],
          borderDashOffset: 5,
          label: {
            ...labelOptions,
            content: goal.red
          }
        },
        {
          type: "line",
          mode: "horizontal",
          scaleID: "y-axis-0",
          value: goal.green,
          borderColor: "rgb(16, 128, 67)", // color green, dark
          borderWidth: 1.3,
          borderDash: [4, 4],
          borderDashOffset: 5,
          label: {
            ...labelOptions,
            content: goal.green
          }
        }
      ];
    } else {
      return [];
    }
  },

  options: function(type) {
    var chart = this;
    var xAxesCallback = function(value) {
      return chart.dateDisplay.dateFor(value, chart.get("object"));
    };
    var yAxesCallback = function(value) {
      var number = chart.numberKDisplay(value);
      return chart.numberTextWithType(number, chart.get("object.numberType"));
    };
    // Switch Axes Callbacks for horizontal bar
    if (chart.object.barType == "horizontalBar") {
      xAxesCallback = function(value) {
        var number = chart.numberKDisplay(value);
        return chart.numberTextWithType(number, chart.get("object.numberType"));
      };
      yAxesCallback = function(value) {
        return chart.dateDisplay.dateFor(value, chart.get("object"));
      };
    }

    let options = {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          bottom: this.chartDisplaysXAxis() ? 0 : 35,
          right: this.chartDisplaysXAxis() ? 0 : 5,
          left: this.chartDisplaysYAxis()
            ? 0
            : this.object.axisLabelType === "name"
            ? 135
            : 50
        }
      },
      legend: {
        display: this.chartDisplayLegend(),
        position: "top",
        labels: {
          fontSize: this.print ? 20 : 10,
          padding: this.print ? 10 : 5,
          usePointStyle: true,
          boxWidth: this.print ? 8 : 4
        }
      },
      scales: {
        xAxes: [
          {
            display: this.chartDisplaysXAxis(),
            gridLines: {
              display: type != "pie",
              color: "rgba(0, 0, 0, 0)"
            },
            stacked: type == "stacked",
            ticks: {
              beginAtZero: chart.get("object.beginAtZero") == true,
              display: type != "pie",
              fontSize: this.print ? 24 : 12,
              suggestedMax: this.objectMaxValue * 1.1,
              userCallback: xAxesCallback
            }
          }
        ],
        yAxes: [
          {
            display: type != "pie" && this.chartDisplaysYAxis(),
            stacked: type == "stacked",
            ticks: {
              beginAtZero: chart.get("object.beginAtZero") == true,
              fontSize: this.print ? 24 : 12,
              suggestedMax: this.objectMaxValue * 1.1,
              userCallback: yAxesCallback
            }
          }
        ]
      },
      tooltips: {
        mode: "nearest",
        callbacks: {
          title: function(tooltip, data) {
            var t = tooltip[0].index;
            var s = tooltip[0].datasetIndex;
            if (data.datasets[s].dates && data.datasets[s].dates[t]) {
              return data.datasets[s].dates[t];
            } else {
              return data.labels[t];
            }
          },
          label: function(tooltipItem, data) {
            var datasetLabel =
              data.datasets[tooltipItem.datasetIndex].label || "";
            var rawNumber =
              data.datasets[tooltipItem.datasetIndex].data[tooltipItem.index];
            var number = chart.numberWithDecimalPlaces(
              rawNumber,
              chart.get("object.decimalPlaces")
            );
            var label = chart.numberTextWithType(
              number,
              chart.get("object.numberType")
            );
            if (chart.get("object.kind") === "stacked") {
              var indexData = data.datasets.map(function(set) {
                return set.data[tooltipItem.index];
              });
              var indexTotal = indexData.reduce(function(total, num) {
                return total + num;
              });
              var indexPercent =
                Math.round((rawNumber / indexTotal) * 10000) / 100;
              return datasetLabel + ": " + label + " (" + indexPercent + "%)";
            } else if (chart.get("object.kind") === "pie") {
              var total = data.datasets[tooltipItem.datasetIndex].data.reduce(
                function(total, num) {
                  return total + num;
                }
              );
              var percent = Math.round((rawNumber / total) * 10000) / 100;
              return (
                data.datasets[tooltipItem.datasetIndex].labels[
                  tooltipItem.index
                ] +
                ": " +
                label +
                " (" +
                percent +
                "%)"
              );
            } else {
              return datasetLabel + ": " + label;
            }
          }
        }
      },
      annotation: {
        annotations: [...this.goalAnnotationOptions()]
      }
    };

    options.plugins = {
      datalabels: {}
    };

    if (chart.object.showDataLabels) {
      options.plugins.datalabels = {
        ...this.metricValueLabelOptions()
      };
    }

    if (chart.object.showAxisLabels && type !== "pie") {
      options.plugins.datalabels = {
        ...options.plugins.datalabels,
        ...this.axisLabelOptions()
      };
    }

    return options;
  },

  chartDisplayLegend() {
    let chart = this.object;
    if (chart.kind === "pie") {
      return !chart.showDataLabels;
    } else {
      return true;
    }
  },

  chartDisplaysXAxis() {
    let chart = this.object;
    if (chart.kind === "bar") {
      if (chart.barType === "horizontalBar") {
        return true;
      }
      return !chart.showAxisLabels;
    } else {
      return true;
    }
  },

  chartDisplaysYAxis() {
    let chart = this.object;
    if (chart.kind === "bar") {
      if (chart.barType === "horizontalBar") {
        return !chart.showAxisLabels;
      }
      return true;
    } else {
      return true;
    }
  },

  chartIsSinglePeriod() {
    return this.objectData.dates.length <= 1;
  },

  chartIsVersePrior() {
    return this.object.prior > 0;
  },

  numberTextWithType: function(number, type) {
    if (type == "dollar") {
      return "$" + number;
    } else if (type == "percent") {
      return String(+(number * 100).toFixed(8)) + "%";
    } else {
      return number;
    }
  },

  numberKDisplay: function(number) {
    var negativeHelper = 1;
    if (number < 0) {
      negativeHelper = -1;
    }
    var abs = Math.abs(number);
    if (abs < 1000) {
      return number.toLocaleString("en");
    } else if (1000 <= abs && abs < 1000000) {
      return (Math.ceil(abs / 10) / 100) * negativeHelper + "k";
    } else if (1000000 <= abs) {
      return (Math.ceil(abs / 10000) / 100) * negativeHelper + "M";
    }
    return number.toLocaleString("en");
  },

  numberWithDecimalPlaces: function(number, decimals) {
    decimals = decimals || 0;
    var n = Number(number);
    var pow = Math.pow(10, Number(decimals));
    n = Math.round(n * pow) / pow;
    var string = n.toLocaleString("en");
    var decimalPlaces = string.split(".")[1];
    if (decimals > 0) {
      if (!decimalPlaces || decimalPlaces.length == 0) {
        string += ".";
        decimalPlaces = "";
      }
      var toAdd = decimals - decimalPlaces.length;
      for (var i = 0; i < toAdd; i++) {
        string += "0";
      }
    }
    return string;
  }
});
