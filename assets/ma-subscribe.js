/* Anchored Intelligence sign-up: sends an address to the Zoho Campaigns list "Anchored Intelligence"
   (form "Website sign-up", double opt-in: Zoho emails the person a Confirm link before adding them).
   Used by /Newsletters/ and by the Strategic Inquiry's newsletter box. Values come from the form's embed code;
   if the Zoho form is ever re-created, replace them here.
   Submits a real form into a hidden frame, exactly as Zoho's own script-less embed does. */
window.MA_subscribe = function (email, name) {
  var f = {
    CONTACT_EMAIL: email, LASTNAME: name || '',
    submitType: 'optinCustomView', emailReportId: '', formType: 'QuickForm', zx: '1dfc824adf', zcvers: '2.0',
    oldListIds: '', mode: 'OptinCreateView', zcld: '15b8c8aa60e51394', zctd: '15b8c8aa60e51211',
    zc_trackCode: 'ZCFORMVIEW', zc_formIx: '3z4f54a2dc654956c13236234e98276dd95abdda05c8f18a4b1e31dcc14249eb24'
  };
  return new Promise(function (resolve) {
    var name_ = 'ma_zc_' + Date.now();
    var fr = document.createElement('iframe');
    fr.name = name_; fr.title = 'Newsletter sign-up'; fr.setAttribute('aria-hidden', 'true');
    fr.style.cssText = 'position:absolute;width:1px;height:1px;left:-9999px;border:0';
    document.body.appendChild(fr);
    var form = document.createElement('form');
    form.method = 'POST'; form.action = 'https://zgp4-zgp4.maillist-manage.in/weboptin.zc';
    form.target = name_; form.style.display = 'none'; form.acceptCharset = 'UTF-8';
    Object.keys(f).forEach(function (k) {
      var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = f[k]; form.appendChild(i);
    });
    document.body.appendChild(form);
    var done = false, finish = function () { if (!done) { done = true; resolve(); } };
    fr.addEventListener('load', finish);
    setTimeout(finish, 6000);
    form.submit();
  });
};
