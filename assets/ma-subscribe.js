/* Anchored Intelligence sign-up, through Zoho Campaigns' own form script.
   List "Anchored Intelligence", form "Website sign-up", double opt-in (Zoho emails a Confirm link first).
   The website keeps its own visible form; on Send it fills Zoho's form, hidden off-screen, and presses its button,
   so Zoho's script does the sending exactly as on Zoho's hosted page. Used by /Newsletters/ and the Strategic
   Inquiry's newsletter box. If the Zoho form is ever re-created, replace ZC_FORM and ZC_HTML with its "No CSS" code. */
(function(){
  var ZC_FORM="sf3z4f54a2dc654956c13236234e98276dd95abdda05c8f18a4b1e31dcc14249eb24";
  var ZC_HTML="<div name=\"signupFormContainer\">\n<input type=\"hidden\" id=\"signupTmplName\" value=\"quick_form_1\">\n<input type=\"hidden\" value=\"0\" id=\"recapThemeOptin\">\n<input type=\"hidden\" id=\"orgNameFull\" value=\"Mind Anchor\">\n<div id=\"sf3z4f54a2dc654956c13236234e98276dd95abdda05c8f18a4b1e31dcc14249eb24\" data-type=\"signupform\">\n<div id=\"customForm\">\n<div class=\"quick_form_2_css\" name=\"SIGNUP_BODY\">\n<div>\n<span id=\"SIGNUP_HEADING\">Join Our Newsletter</span>\n<div style=\"position:relative;\">\n<div id=\"Zc_SignupSuccess\" style=\"display:none;position:absolute;margin-left:4%;width:90%;background-color: white; padding: 3px; border: 3px solid rgb(194, 225, 154);  margin-top: 10px;margin-bottom:10px;word-break:break-all \">\n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n<tbody>\n<tr>\n<td width=\"10%\">\n<img class=\"successicon\" src=\"https://ma.zoho.in/images/challangeiconenable.jpg\" align=\"absmiddle\">\n</td>\n<td>\n<span id=\"signupSuccessMsg\" style=\"color: rgb(73, 140, 132); font-family: sans-serif; font-size: 14px;word-break:break-word\">&nbsp;&nbsp;Thank you for Signing Up</span>\n</td>\n</tr>\n</tbody>\n</table>\n</div>\n</div>\n<form method=\"POST\" id=\"zcampaignOptinForm\" action=\"https://zgp4-zgp4.maillist-manage.in/weboptin.zc\" target=\"_zcSignup\">\n<div id=\"errorMsgDiv\">Please correct the marked field(s) below.</div>\n<div>\n<input type=\"text\" placeholder=\"Email\" changeitem=\"SIGNUP_FORM_FIELD\" name=\"CONTACT_EMAIL\" id=\"EMBED_FORM_EMAIL_LABEL\">\n</div>\n<div>\n<input type=\"text\" placeholder=\"Name\" changeitem=\"SIGNUP_FORM_FIELD\" name=\"LASTNAME\" id=\"LASTNAME\">\n</div>\n<div>\n<input type=\"button\" name=\"SIGNUP_SUBMIT_BUTTON\" id=\"zcWebOptin\" value=\"Join Now\">\n</div>\n<input type=\"hidden\" id=\"fieldBorder\" value=\"\">\n<input type=\"hidden\" id=\"submitType\" name=\"submitType\" value=\"optinCustomView\">\n<input type=\"hidden\" id=\"emailReportId\" name=\"emailReportId\" value=\"\">\n<input type=\"hidden\" id=\"formType\" name=\"formType\" value=\"QuickForm\">\n<input type=\"hidden\" name=\"zx\" id=\"cmpZuid\" value=\"1dfc824adf\">\n<input type=\"hidden\" name=\"zcvers\" value=\"2.0\">\n<input type=\"hidden\" name=\"oldListIds\" id=\"allCheckedListIds\" value=\"\">\n<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"OptinCreateView\">\n<input type=\"hidden\" id=\"zcld\" name=\"zcld\" value=\"15b8c8aa60e51394\">\n<input type=\"hidden\" id=\"zctd\" name=\"zctd\" value=\"15b8c8aa60e51211\">\n<input type=\"hidden\" id=\"document_domain\" value=\"\">\n<input type=\"hidden\" id=\"zc_Url\" value=\"zgp4-zgp4.maillist-manage.in\">\n<input type=\"hidden\" id=\"new_optin_response_in\" value=\"0\">\n<input type=\"hidden\" id=\"duplicate_optin_response_in\" value=\"0\">\n<input type=\"hidden\" name=\"zc_trackCode\" id=\"zc_trackCode\" value=\"ZCFORMVIEW\">\n<input type=\"hidden\" id=\"zc_formIx\" name=\"zc_formIx\" value=\"3z4f54a2dc654956c13236234e98276dd95abdda05c8f18a4b1e31dcc14249eb24\">\n<input type=\"hidden\" id=\"viewFrom\" value=\"URL_ACTION\">\n<span style=\"display: none\" id=\"dt_CONTACT_EMAIL\">1,true,6,Contact Email,2</span>\n<span style=\"display: none\" id=\"dt_FIRSTNAME\">1,false,1,First Name,2</span>\n<span style=\"display: none\" id=\"dt_LASTNAME\">1,false,1,Last Name,2</span>\n</form>\n</div>\n</div>\n</div>\n</div>\n<input type=\"hidden\" id=\"signupFormType\" value=\"QuickForm_Vertical\">\n<div></div>\n<div id=\"zcOptinOverLay\" oncontextmenu=\"return false\"></div>\n<div id=\"zcOptinSuccessPopup\">\n<span onclick=\"closeSuccessPopup()\">\n<img src=\"//campaigns.zoho.in/images/videoclose.png\">\n</span>\n\n<div id=\"zcOptinSuccessPanel\"></div>\n</div>\n</div>\n<div id=\"zcOptinOverLay\" oncontextmenu=\"return false\" style=\"display:none;text-align: center; background-color: rgb(0, 0, 0); opacity: 0.5; z-index: 100; position: fixed; width: 100%; top: 0px; left: 0px; height: 988px;\"></div>\n<div id=\"zcOptinSuccessPopup\" style=\"display:none;z-index: 9999;width: 800px; height: 40%;top: 84px;position: fixed; left: 26%;background-color: #FFFFFF;border-color: #E6E6E6; border-style: solid; border-width: 1px;  box-shadow: 0 1px 10px #424242;padding: 35px;\">\n<span style=\"position: absolute;top: -16px;right:-14px;z-index:99999;cursor: pointer;\" id=\"closeSuccess\">\n<img src=\"https://ma.zoho.in/images/videoclose.png\">\n</span><div id=\"zcOptinSuccessPanel\"></div></div>\n";
  var ready=null;
  window['runOnFormSubmit_'+ZC_FORM]=function(){};
  function ensure(){
    if(ready)return ready;
    ready=new Promise(function(res,rej){
      var box=document.createElement('div');
      box.setAttribute('aria-hidden','true');
      box.style.cssText='position:absolute;left:-10000px;top:0;width:400px;height:1px;overflow:hidden';
      box.innerHTML=ZC_HTML; document.body.appendChild(box);
      var s=document.createElement('script'); s.src='https://ma.zoho.in/js/optin.min.js';
      s.onload=function(){try{setupSF(ZC_FORM,'ZCFORMVIEW',false,'light',false,'undefined');setTimeout(res,300)}catch(e){rej(e)}};
      s.onerror=rej; document.head.appendChild(s);
    });
    return ready;
  }
  window.MA_subscribe=function(email,name){
    return ensure().then(function(){
      var root=document.getElementById(ZC_FORM);
      var em=root.querySelector('[name=CONTACT_EMAIL]'), nm=root.querySelector('[name=LASTNAME]');
      em.value=email; if(nm)nm.value=name||'';
      [em,nm].forEach(function(i){if(i){i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}});
      root.querySelector('#zcWebOptin').click();
      return new Promise(function(r){setTimeout(r,2500)});
    });
  };
  window.MA_subscribe_prepare=ensure;
})();
