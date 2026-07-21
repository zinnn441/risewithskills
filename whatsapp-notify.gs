/**
 * RiseWithSkills — Form 2 WhatsApp notifier
 * ---------------------------------------------------------------------
 * WHAT THIS DOES
 * Every time someone submits Form 2 (final qualification form), this
 * script sends Fatima a WhatsApp message with the new lead's details,
 * using the free CallMeBot API.
 *
 * ONE-TIME SETUP (about 10 minutes, no coding required beyond pasting)
 * ---------------------------------------------------------------------
 * 1. Activate CallMeBot on your own WhatsApp:
 *    a. Save this number to your phone contacts: +34 644 51 95 23
 *    b. Send it this exact WhatsApp message: "I allow callmebot to send me messages"
 *    c. You'll receive an API key back from CallMeBot. Copy it.
 *
 * 2. Open Form 2's response spreadsheet (Google Sheets):
 *    Extensions > Apps Script.
 *
 * 3. Delete any starter code there, paste this entire file in its place.
 *
 * 4. Fill in your own phone number and API key just below.
 *
 * 5. Click the clock icon on the left (Triggers) > "+ Add Trigger":
 *    - Choose which function to run: sendWhatsAppOnFormSubmit
 *    - Select event source: "From spreadsheet"
 *    - Select event type: "On form submit"
 *    - Save. Google will ask you to authorize the script — approve it
 *      (it's your own script, running only for you).
 *
 * That's it — no server, no monthly cost, only your own WhatsApp number
 * and API key are used. No one else has access to this.
 * ---------------------------------------------------------------------
 */

// ==== FILL THESE IN (Fatima's own details only) ====
const FATIMA_WHATSAPP_NUMBER = "91XXXXXXXXXX"; // country code + number, no + or spaces
const CALLMEBOT_API_KEY = "REPLACE_WITH_YOUR_CALLMEBOT_API_KEY";
// =====================================================

function sendWhatsAppOnFormSubmit(e) {
  try {
    const values = e.namedValues; // { "Question title": ["answer"] }

    const lines = [];
    lines.push("New enrollment lead — RiseWithSkills");
    for (const key in values) {
      lines.push(key + ": " + values[key].join(", "));
    }
    const message = lines.join("\n");

    const url = "https://api.callmebot.com/whatsapp.php"
      + "?phone=" + FATIMA_WHATSAPP_NUMBER
      + "&text=" + encodeURIComponent(message)
      + "&apikey=" + CALLMEBOT_API_KEY;

    UrlFetchApp.fetch(url);
  } catch (err) {
    // If this ever fails, check the Executions tab (clock icon) in
    // Apps Script for the error message.
    Logger.log(err.toString());
  }
}
