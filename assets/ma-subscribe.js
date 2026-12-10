/* Anchored Intelligence sign-up: sends an address to the Zoho Campaigns list "Anchored Intelligence"
   (form "Website sign-up", double opt-in: Zoho emails the person a Confirm link before adding them).
   Used by /Newsletters/ and by the Strategic Inquiry's newsletter box. Values come from the form's embed code;
   if the Zoho form is ever re-created, replace them here. */
window.MA_subscribe = function (email, name) {
  var f = {
    CONTACT_EMAIL: email, LASTNAME: name || '',
    submitType: 'optinCustomView', emailReportId: '', formType: 'QuickForm', zx: '1dfc824adf', zcvers: '2.0',
    oldListIds: '', mode: 'OptinCreateView', zcld: '15b8c8aa60e51394', zctd: '15b8c8aa60e51211',
    zc_trackCode: 'ZCFORMVIEW', zc_formIx: '3z4f54a2dc654956c13236234e98276dd95abdda05c8f18a4b1e31dcc14249eb24'
  };
  var body = new URLSearchParams();
  Object.keys(f).forEach(function (k) { body.append(k, f[k]); });
  return fetch('https://zgp4-zgp4.maillist-manage.in/weboptin.zc', { method: 'POST', mode: 'no-cors', body: body });
};
