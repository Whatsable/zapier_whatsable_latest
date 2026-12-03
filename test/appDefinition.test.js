// The same compile-then-validate the CLI runs on `zapier validate` and `zapier push`.
const { prepareApp, validateApp } = require('zapier-platform-core/src/tools/schema');
const App = require('../index');

describe('app definition', () => {
  it('passes the Zapier platform schema', () => {
    expect(validateApp(prepareApp(App))).toEqual([]);
  });

  it('keeps every trigger and action key', () => {
    expect(Object.keys(App.creates).sort()).toEqual([
      'get_message_delivery_status',
      'schedule_follow_up_message',
      'send_whatsapp_message',
      'send_whatsapp_message_to_group',
      'update_contact',
    ]);
    expect(App.triggers.whatsable_message_trigger).toBeDefined();
  });

  it('keeps every Credential Type value', () => {
    const field = App.triggers.whatsable_message_trigger.operation.inputFields.find(
      (f) => f.key === 'credentialType'
    );
    expect(Object.keys(field.choices).sort()).toEqual([
      'notifier',
      'notifyer',
      'notifyerSystemAll',
      'whatsableTrigger',
    ]);
    expect(field.default).toBe('notifyer');
  });
});
