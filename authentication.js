'use strict';

const { validateApiKey } = require('./whatsableApi');

const test = (z, bundle) =>
  validateApiKey(z, bundle).then((result) => ({
    ...result,
    email: result.email || result.user_email || result.userId || result.user_id || result.product,
  }));

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'apiKey',
      label: 'API Key',
      required: true,
      helpText:
        'Paste your Whatsable API key. Create one in Whatsable under API keys in the sidebar (https://console.whatsable.app/settings/api-keys).',
    },
  ],

  // The test method allows Zapier to verify that the credentials a user provides
  // are valid. We'll execute this method whenever a user connects their account for
  // the first time.
  test,
  connectionLabel: 'Whatsable API Key',
};