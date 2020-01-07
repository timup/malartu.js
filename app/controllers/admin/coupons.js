import Controller from '@ember/controller';
import { computed, set } from '@ember/object';
import { task } from 'ember-concurrency';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  toast: service(),
  coupons: computed(function() {
    return this.couponsTask.perform();
  }),
  couponList: computed("coupons.value.length", function() {
    return (this.coupons.value || []).map(function(c) {
      return {
        id: c.id,
        message: c.name,
        created_at: "Redeemed by: "+ c.redeemed_by.length
      };
    });
  }),
  couponsTask: task(function*() {
    return yield this.get("ajax").request("/i2/admin/coupons").then((r) => {
      return r.coupons;
    }, ()=> {
      return [];
    });
  }),
  actions: {
    save() {
      var name = document.getElementById('couponName').value;
      var details = document.getElementById('couponDetails').value;
      var code = document.getElementById('couponCode').value;

      var data = {
        coupon: {
          name: name,
          details: details,
          code: code
        }
      };
      if(this.coupon && this.coupon.id) {
        this.get("ajax").put("/i2/admin/coupons/"+this.coupon.id, data).then(() => {
          this.set("coupon", {});
          this.set("viewingId", null);
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      } else {
        this.get("ajax").post("/i2/admin/coupons", data).then((r) => {
          set(r.coupon, 'redeemed_by', []);
          this.coupons.value.pushObject(r.coupon);
          this.set("coupon", {});
          this.set("viewingId", null);
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }

    },
    viewCoupon(id) {
      this.set("viewingId", id);
      if(id) {
        this.set("coupon", this.coupons.value.filter(function(c) {
          return c.id == id;
        })[0]);
      }
    }
  }
});
