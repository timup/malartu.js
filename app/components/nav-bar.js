import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { Socket } from '../phoenix.min';
import { observer } from '@ember/object';

export default Component.extend({
  user: service(),
  windowView: service(),
  tagName: '',
  userObserver: observer("user.user.id", function() {
    this.connect();
  }),
  actions: {
    signOut: function() {
      this.get("user").removeSession();
    },
  },
  connect: function() {
    const socket = new Socket("ws://localhost:4000/socket", {params: {token: this.user.user.id}})
    console.log(socket);
    socket.connect();

    const channel = socket.channel(`notifications:${this.user.user.id}`);
    channel.join().receive('ok', (response) => {
      console.log(response);
      // do something like display the content of responsePayload.challenge
    });

    channel.on('notification', (response)=> {
      console.log('notification', response);
    });
  },
});
