import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
    actions: {
        sendResetInstructions: function() {
            this.send("sendInstructions");
        }
    }
});
