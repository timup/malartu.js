import { helper } from '@ember/component/helper';

export function assetHelper(params, hash) {
  switch(hash.integration){
    case 'api':
      return '/assets/images/api.png';
    case 'excel':
      return '/assets/images/palm-reader.png';
    case 'facebook_ads':
      return '/assets/images/facebook-ads.png';
    case 'facebook':
      return '/assets/images/facebook.png';
    case 'google_analytics':
      return '/assets/images/google_analytics.png';
    case 'harvest':
      return '/assets/images/harvest.png';
    case 'icontact':
      return '/assets/images/icontact.png';
    case 'mailchimp':
      return '/assets/images/mailchimp.png';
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
    case 'kervello':
      return '/assets/images/kervello.png';
    case 'neilspangler':
      return '/assets/images/neilspangler.png';
    case 'beanlogix':
      return '/assets/images/beanlogix.png';
    case 'naturalpathbookkeeping':
      return '/assets/images/naturalpathbookkeeping.png';
    case 'totallybooked':
      return '/assets/images/totallybooked.png';
    case 'peterfreuler':
      return '/assets/images/peterfreuler.png';
    case 'resultscfo':
      return '/assets/images/resultscfo.png';
    case 'targetthrb':
      return '/assets/images/targetthrb.png';
    case 'laxo':
      return '/assets/images/laxo.png';
    case 'spinemd':
      return '/assets/images/vsi.png';
    case 'nitneil':
      return '/assets/images/nitneil.png';
  }
  return '';
}

export default helper(assetHelper);
