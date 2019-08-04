import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { Socket } from '../phoenix.min';
import { observer } from '@ember/object';
import config from 'malartu-frontend/config/environment';

export default Component.extend({
  user: service(),
  windowView: service(),
  tagName: '',
  userObserver: observer("user.user.id", function() {
    this.connect();
  }),
  didInsertElement: function() {
    var logo = document.getElementById("userLogo");
    logo.onerror = this.replaceUserLogo;
  },
  actions: {
    signOut: function() {
      this.get("user").removeSession();
    },
  },
  connect: function() {
    const component = this;
    const socket = new Socket(config.APP.websockets+"/socket", {params: {token: this.user.user.id}})
    socket.connect();

    const channel = socket.channel(`notifications:${this.user.user.id}`);
    channel.join().receive('ok', () => {
    });

    channel.on('notification', (response)=> {
      component.user.addNotification(1);
    });
  },
  replaceUserLogo: function() {
    var logo = document.getElementById("userLogo");
    logo.src = "/assets/images/Malartu-U.png";
  },
});
