import { helper } from "@ember/component/helper";

export default helper(function integrationDisplayName([integration]) {
  switch (integration) {
    case "api":
      return "Malartu API";
    case "club_ready":
      return "Club Ready";
    case "excel":
      return "Excel";
    case "facebook_ads":
      return "Facebook Ads";
    case "facebook":
      return "Facebook";
    case "google_analytics":
      return "Google Analytics";
    case "harvest":
      return "Harvest";
    case "icontact":
      return "iContact";
    case "mailchimp":
      return "MailChimp";
    case "neon":
      return "Neon CRM";
    case "quickbooks":
      return "Quickbooks";
    case "connect_to_quickbooks":
      return "Connect To Quickbooks";
    case "quickbooks_enterprise":
      return "Quickbooks Enterprise";
    case "salesforce":
      return "Salesforce";
    case "salesloft":
      return "Salesloft";
    case "sem_rush":
      return "SEMrush";
    case "shopify":
      return "Shopify";
    case "square":
      return "Square";
    case "stripe":
      return "Stripe";
    case "twitter":
      return "Twitter";
    case "xero":
      return "Xero";
    case "zapier":
      return "Zapier";
  }
  return "";
});
