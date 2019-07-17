import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  toast: service(),
  user: service(),
  checkoutCall: "Save",
  expectedPrice: 0,
  loading: false,
  showEmail: true,
  didInsertElement: function() {
    // Create a Stripe client.
    var stripe = Stripe('pk_test_t3R2b0n5iOhdvCUan9S9uP7c');
    this.set("stripe", stripe);
    // Create an instance of Elements.
    var elements = stripe.elements();

    // Custom styling can be passed to options when creating an Element.
    // (Note that this demo uses a wider set of styles than the guide below.)
    var style = {
      base: {
        color: '#32325d',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
          color: '#aab7c4'
        }
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a'
      }
    };

    // Create an instance of the card Element.
    var card = elements.create('card', {style: style});

    // Add an instance of the card Element into the `card-element` <div>.
    card.mount('#card-element');
    this.set("card", card);

    // Handle real-time validation errors from the card Element.
    card.addEventListener('change', function(event) {
      var displayError = document.getElementById('card-errors');
      if (event.error) {
        displayError.textContent = event.error.message;
      } else {
        displayError.textContent = '';
      }
    });
  },
  // Submit the form with the token ID.
  stripeTokenHandler: function(token) {
    var data = { stripeToken: token.id, price: this.get("expectedPrice") };
    var email = document.getElementById("email");
    if(email) { data.email = email.value; }
    this.get("ajax").put("/i2/customer", data).then((response) => {
      this.get("toast").toast({message: "Complete!"})
      this.completedCheckout(response);
    }, (error)=> {
      this.get("toast").toast({error: error})
    });
    // var hiddenInput = document.createElement('input');
    // hiddenInput.setAttribute('type', 'hidden');
    // hiddenInput.setAttribute('name', 'stripeToken');
    // hiddenInput.setAttribute('value', token.id);
    // form.appendChild(hiddenInput);
    // Submit the form
  },
  actions: {
    checkout: function() {
      var checkout = this;

      this.get("stripe").createToken(this.get("card")).then(function(result) {
        if (result.error) {
          // Inform the user if there was an error.
          var errorElement = document.getElementById('card-errors');
          errorElement.textContent = result.error.message;
        } else {
          // Send the token to your server.
          checkout.stripeTokenHandler(result.token);
        }
      });
    }
  }

});
