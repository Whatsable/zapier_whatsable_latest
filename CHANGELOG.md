## 4.0.4

Descriptions, help texts and output fields now say what the app and Whatsable actually do. Every key and id is unchanged, so existing Zaps keep working.

1. Fix create/update_contact — "Remove All" no longer drops the labels to add; Whatsable clears every label, then applies them
2. Update create/update_contact — the description no longer claims it assigns the chat; a person label does that
3. Update trigger/whatsable_message_trigger — description, Credential Type labels and help, and the setup box describe incoming delivery, the Outgoing messages option and Settings → Webhooks
4. Update trigger/whatsable_message_trigger — declare channel, send_by, was_message_by_human, referral and button_reply as output fields; the samples carry channel
5. Update authentication — API key help points to Settings → API keys; connection label is "Whatsable API Key"
6. Update create/send_whatsapp_message, create/schedule_follow_up_message and create/update_contact — samples and output fields match what Whatsable returns
7. Update create/get_message_delivery_status — description spacing; sample system_user is an author name
8. Update create/schedule_follow_up_message — UTC timezone; the condition's label list is "Labels to check"; Note is no longer offered (a scheduled message does not save it)
9. Update error messages for a key of the wrong product, and the group action description
10. Remove the label lookup on api:5kFCwVpE/labels/get_labels (410 Gone); the n8n/label fallback stays
11. Remove unregistered files creates/createMessage.js, creates/sendSessionGroupMessage.js and triggers/incomingMessage.js

## 4.0.3

Scheduled follow-ups keep the clock time the Zap mapped and use the Timezone dropdown.

1. Change Scheduled Date and Time from a datetime field to plain text, so Zapier no longer rewrites the value into the Zap account timezone
2. Send that clock time with no `Z` or offset, plus the selected timezone as `time_zone`

## 4.0.2

No changelog entry was written for 4.0.2. The likely change is commit 9a4d61b (API key help link to notifyer.whatsable.app and the schedule datetime ISO format); confirm with `zapier versions` before relying on it.

## 4.0.1

Fix trigger sample data and auth help.

1. Fix trigger/whatsable_message_trigger — phone_number sample uses string type; all user_id samples use UUID strings
2. Fix authentication — add dashboard link for API key help text

## 4.0.0

Major release with dedicated actions and an updated message trigger.

1. Update create/send_whatsapp_message — send WhatsApp templates and non-template messages for Notifyer, Notifier, and WhatsAble
2. Update create/schedule_follow_up_message — schedule template and non-template follow-ups with relative/specific timing and reply/label conditions
3. Update create/update_contact — add display name, note, and label dropdowns for add/remove labels
4. Update create/get_message_delivery_status — check delivery/read status by message ID
5. Update create/send_whatsapp_message_to_group — send group messages for WhatsAble
6. Update trigger/whatsable_message_trigger — unified incoming/outgoing webhook trigger with updated sample data, is_scheduled field, and UUID user_id samples
7. Fix create/update_contact — restore label dropdowns for Add Label and Remove Label fields
8. Fix trigger/whatsable_message_trigger — phone_number sample uses string type to match output field
9. Fix authentication — add dashboard link for API key help text

Removed legacy create/perform_whatsable_operation. Existing Zaps using that action must be recreated with the dedicated actions above.

## 3.0.3

Maintenance release with trigger sample updates and scheduling improvements.
