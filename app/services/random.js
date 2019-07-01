import Service from '@ember/service';

export default Service.extend({
  hex: function(l = 32) {
    var text = "";
    var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    for (var i = 0; i < l; i++)
      text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
  }
});
