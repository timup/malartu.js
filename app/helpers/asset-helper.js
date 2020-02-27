import { helper } from '@ember/component/helper';

export function assetHelper(params, hash) {
  switch(hash.integration){
    case 'malartu':
      return '/assets/images/malartu.svg';
    case 'api':
      return '/assets/images/api.png';
    case 'club_ready':
      return '/assets/images/club_ready.png';
    case 'club_ready_excel':
      return '/assets/images/club_ready.png';
    case 'excel':
      return '/assets/images/palm-reader.png';
    case 'facebook_ads':
      return '/assets/images/facebook-ads.png';
    case 'facebook':
      return '/assets/images/facebook.png';
    case 'freshbooks':
      return '/assets/images/freshbooks.png';
    case 'google_analytics':
      return '/assets/images/google_analytics.png';
    case 'harvest':
      return '/assets/images/harvest.png';
    case 'hubspot':
      return '/assets/images/hubspot.png';
    case 'icontact':
      return '/assets/images/icontact.png';
    case 'instagram':
      return '/assets/images/instagram.png';
    case 'mailchimp':
      return '/assets/images/mailchimp.png';
    case 'mindbody':
      return '/assets/images/mindbody.png';
    case 'neon':
      return '/assets/images/neon.png';
    case 'quickbooks':
      return '/assets/images/quickbooks.png';
    case 'connect_to_quickbooks':
      return '/assets/images/connect_to_quickbooks.png';
    case 'quickbooks_enterprise':
      return '/assets/images/quickbooks_enterprise.png';
    case 'salesforce':
      return '/assets/images/salesforce.png';
    case 'salesloft':
      return '/assets/images/salesloft.png';
    case 'sem_rush':
      return '/assets/images/sem_rush.png';
    case 'shopify':
      return '/assets/images/shopify.png';
    case 'square':
      return '/assets/images/square.png';
    case 'stripe':
      return '/assets/images/stripe.png';
    case 'tsheets':
      return '/assets/images/tsheets.png';
    case 'twitter':
      return '/assets/images/twitter.png';
    case 'xero':
      return '/assets/images/xero.png';
    case 'zapier':
      return '/assets/images/zapier.png';
    case 'Malartu-U':
      return '/assets/images/Malartu-U.png';
  }
  return '';
}

export default helper(assetHelper);
