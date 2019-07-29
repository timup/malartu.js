import Service from '@ember/service';

export default Service.extend({
  numberWithFormat: function(value, format) {
    if(format == "number") {
      return String(value);
    }else if(format == "dollar"){
      return "$" + String(value);
    }else if(format == "percent"){
      return String(value) + "%";
    }
  },
  numberWithDecimals: function(number, decimals) {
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
