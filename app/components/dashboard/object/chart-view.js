import Component from '@ember/component';
import { later } from '@ember/runloop';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  user: service(),
  didInsertElement: function() {
    this.run();
  },
  changes: observer("objectData.rows.length", "object.updated",
                    "object.kind", "object.barType", "object.lineType", "object.numberType",
                    "object.beginAtZero",
                    function() { this.run(); }),
  run: function() {
    var chart = this;
    var colors = this.get("user.theme.rgb.charts");
    var colorCount = colors.length;
    var type = chart.chartJSType(chart.get("object"), chart.get("object"));
    var datasets = [];
    for (var i = 0; i < this.get("object.rows").length; i++) {
      var row = this.get("object.rows")[i];
      var data = chart.get("objectData.rows").filter(function(r) { return r.id == row.id; })[0];
      var colorInt = (i) % colorCount;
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

      if(row.nextTo && data.nextTo) {
        var name = row.nextTo.name;
        if(row.nextTo.budget) { name += " Budget"; }
        var nextTo = {
          label: name,
          type: chart.chartJSType(row, chart.get("object")) || type,
          data: data.values.mapBy("nextTo"),
          backgroundColor: colors[colorInt],
          borderColor: colors[colorInt],
          dates: data.values.mapBy("nextToDate"), // Used in the callback for correct date
          showLine: true
        };
        this.changeFor(chart, row, nextTo);
        datasets.pushObject(nextTo);
      }
    }
    var labels = chart.get("objectData.dates");
    // Pie Charts only show "total"
    if(this.get("object.kind") == "pie") {
      labels = datasets.map(function(set) { return set.label; });
      datasets = [{
        data: datasets.map(function(set) { return set.data[0]; }),
        labels: datasets.map(function(set) { return set.label; }),
        backgroundColor: datasets.map(function(set) { return set.backgroundColor; }),
        borderColor: datasets.map(function(set) { return set.borderColor; }),
      }];
    }
    later((function() {
      // Destroy Existing Chart
      if(chart.get("chart")){ chart.get("chart").destroy(); }
      // Create Chart
      chart.chartIt(labels, datasets);
    }), 200);
  },
  chartJSType: function(object, parent) {
    var objectKind = object.kind || parent.kind;
    if(parent.kind == "bar"){
      if(parent.barType == "horizontalBar"){
        return "horizontalBar";
      }else{
        if(object.chartType == "line"){
          return "line";
        }else{
          return "bar";
        }
      }
    }else if(objectKind == "line") {
      return "line";
    } else if(objectKind ==  "stacked") {
      return "bar";
    } else if(objectKind ==  "pie") {
      return "doughnut";
    } else if(objectKind ==  "scatter") {
      return "line";
    }
  },
  chartIt: function(labels, datasets) {
    var opts = this.options(this.get("object.kind"));
    var ctx = document.getElementById("chart"+this.get("object.id"));
    var chart = new Chart(ctx, {
      type: this.chartJSType(this.get("object"), this.get("object")),
      data: {
        labels: labels,
        datasets: datasets
      },
      options: opts
    });
    console.log(datasets, labels);
    this.set("chart", chart);
  },
  changeFor: function(chart, row, set) {
    console.log(chart.get("object.kind"), row);
    if(chart.get("object.kind") == "scatter"){
      set.pointStyle = 'circle';
      set.showLine = false;
      set.pointRadius = 3;
      set.pointBorderWidth = 3;
      set.pointHoverRadius = 3;
      set.pointHoverBorderWidth = 3;
      set.pointBorderColor = null;
    }else if(chart.get("object.kind") == "line"){
      if(row.lineType.includes('straight')){
         set.lineTension = 0;
      }
      if(!row.lineType.includes('Solid')){
        set.backgroundColor = "rgba(255,255,255, 0)";
      }
    }else if(chart.get("object.kind") == "bar" && row.chartType == "line"){
      set.backgroundColor = "rgba(255,255,255, 0)";
    }
  },


  options: function(type) {
    var chart = this;
    return {
      responsive: true,
      maintainAspectRatio: false,
      legend: {
        display: true,
        position: 'top',
        labels: {
          fontSize: 10,
          padding: 5,
          usePointStyle: true
        }
      },
      scales: {
        xAxes: [{
          stacked: type == "stacked",
          gridLines: {
            display: true,
            color: "rgba(0, 0, 0, 0)",
          },
          ticks: {
            beginAtZero: chart.get("object.beginAtZero") == true,
            // display: gridLines,
            userCallback: function(value) {
              return chart.dateDisplay(value, chart.get("object"));
            }
          }
        }],
        yAxes: [{
          display: true,
          stacked: type == "stacked",
          ticks: {
            beginAtZero: chart.get("object.beginAtZero") == true,
            userCallback: function(value) {
              var number = chart.numberKDisplay(value);
              return chart.numberTextWithType(number, chart.get("object.numberType"));
            }
          },
        }]
      },
      tooltips: {
      mode: 'nearest',
      callbacks: {
        title: function(tooltip, data) {
          var t = tooltip[0].index;
          var s = tooltip[0].datasetIndex;
          if(data.datasets[s].dates && data.datasets[s].dates[t]){
            return data.datasets[s].dates[t];
          }else{
            return data.labels[t];
          }
        },
        label: function(tooltipItem, data) {
          var datasetLabel = data.datasets[tooltipItem.datasetIndex].label || '';
          var rawNumber = data.datasets[tooltipItem.datasetIndex].data[tooltipItem.index];
          var number = chart.numberWithDecimalPlaces(rawNumber, chart.get("object.decimalPlaces"));
          var label = chart.numberTextWithType(number, chart.get("object.numberType"));
          if(chart.get("object.kind") === "stacked"){
            var indexData = data.datasets.map(function(set) { return set.data[tooltipItem.index]; });
            var indexTotal = indexData.reduce(function(total, num) {
              return total + num;
            });
            var indexPercent = Math.round(rawNumber / indexTotal * 10000) / 100;
            return datasetLabel + ': ' + label + " (" + indexPercent + "%)";
          }else if(chart.get("object.kind") === 'pie'){
            var total = data.datasets[tooltipItem.datasetIndex].data.reduce(function(total, num) {
              return total + num;
            });
            var percent = Math.round(rawNumber / total * 10000) / 100;
            return data.datasets[tooltipItem.datasetIndex].labels[tooltipItem.index] + ': ' + label + " (" + percent + "%)";
          }else{
            return datasetLabel + ': ' + label;
          }
        }
      }
    }
    };
  },

  dateDisplay: function(date, output) {
    if((typeof date) == 'number') { return date; }
    var display_increment = output.display_increment;
    var year = '';
    var month = '';
    if(display_increment == 'year'){
      date = date.substring(0,4);
    }else if(display_increment == 'quarter'){
      year = date.substring(2,4);
      month = Number(date.substring(5,7));
      var quarter = Math.ceil(month / 3);
      date = 'Q'+quarter+"'"+year;
    }else if(display_increment == 'month' || display_increment == 'ttm'){
      year = date.substring(2,4);
      var months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      month = Number(date.substring(5,7));
      date = months[month] + " '" + year;

    }else if(display_increment == 'week' || display_increment == 'day'){
      year = date.substring(2,4);
      month = date.substring(5,7);
      var day = date.substring(8,10);
      date = month+'-'+day+'-'+year;
    }
    return date;
  },
  numberTextWithType: function(number, type) {
    if(type == 'dollar'){
      return '$'+ number;
    }else if(type == 'percent'){
      return String(+(number * 100).toFixed(8)) + '%';
    }else{
      return number;
    }
  },
  numberKDisplay: function(number) {
    var negativeHelper = 1;
    if(number < 0) { negativeHelper = -1; }
    var abs = Math.abs(number);
    if(abs < 1000) {
      return number.toLocaleString();
    }else if(1000 <= abs  && abs < 1000000){
      return (Math.ceil(abs / 10) / 100 * negativeHelper) + 'k';
    }else if(1000000 <= abs){
      return (Math.ceil(abs / 10000) / 100 * negativeHelper) + 'M';
    }
    return number.toLocaleString();
  },
  numberWithDecimalPlaces: function(number, decimals) {
    decimals = decimals || 0;
    var n = Number(number);
    var pow = Math.pow(10, Number(decimals));
    n = Math.round(n * pow) / pow;
    var string = n.toLocaleString();
    var decimalPlaces = string.split('.')[1];
    if(decimals > 0){
      if(!decimalPlaces || decimalPlaces.length == 0) { string += '.'; decimalPlaces = ''; }
      var toAdd = (decimals - decimalPlaces.length);
      for (var i = 0; i < toAdd; i++) {
        string += '0';
      }
    }
    return string;
  },
});
