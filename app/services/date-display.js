import Service from "@ember/service";

export default Service.extend({
  dateFor: function(date, output) {
    if (typeof date == "number") {
      return date;
    }
    if (output) {
      var display_increment = output.display_increment;
      var year = "";
      var month = "";
      if (display_increment == "year") {
        date = date.substring(0, 4);
        // }else if(display_increment == 'quarter'){
        //   year = date.substring(2,4);
        //   month = Number(date.substring(5,7));
        //   var quarter = Math.ceil(month / 3);
        //   date = 'Q'+quarter+"'"+year;
      } else if (
        display_increment == "quarter" ||
        display_increment == "month" ||
        display_increment == "ttm"
      ) {
        year = date.substring(2, 4);
        var months = [
          "",
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "June",
          "July",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec"
        ];
        month = Number(date.substring(5, 7));
        date = months[month] + " '" + year;
      } else if (display_increment == "week" || display_increment == "day") {
        year = date.substring(2, 4);
        month = date.substring(5, 7);
        var day = date.substring(8, 10);
        date = month + "-" + day + "-" + year;
      }
    }
    return date;
  }
});
