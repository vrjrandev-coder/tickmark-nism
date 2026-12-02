/* Tickmark (Instinct build) — demo login: email code flow, simulated. */
"use strict";
(() => {
  const { $, $$, esc } = UI;
  document.getElementById("hd").innerHTML = UI.header("");
  document.getElementById("ft").innerHTML = UI.footer();
  if (Auth.user()) { location.href = "portal.html"; return; }

  let email = "";
  $("#app").innerHTML = `<div class="band"><div class="wrap" style="max-width:520px">
    <div class="card shadow" style="padding:clamp(22px,4vw,34px)">
      <span class="tag t-brand">One account, every device</span>
      <h1 style="font-size:clamp(26px,3.4vw,32px);margin:12px 0 6px">Log in or create your account</h1>
      <p class="muted small" style="margin:0">Your tests, results and plan follow you across phone and laptop.</p>
      <div class="warn-strip" style="margin:14px 0">Demo login for the prototype — no real account is created and no email is sent. Real accounts and email codes ship with the backend.</div>
      <div id="st1">
        <div class="field"><label for="em">Email</label><input class="inp" id="em" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></div>
        <button class="btn pri" id="sendCode" style="width:100%;margin-top:14px;min-height:50px">Send sign-in code</button>
        <p class="tiny muted" style="margin:12px 0 0;text-align:center">New here? The same email creates your account.</p>
      </div>
      <div id="st2" class="hide">
        <p class="small" style="margin:0 0 12px">We sent a 6-digit code to <b id="emEcho"></b>. <a href="#" id="chEm">Change</a></p>
        <div class="field"><label for="code">Sign-in code</label><input class="inp" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" style="letter-spacing:8px;font-size:22px;text-align:center"></div>
        <p class="tiny muted" style="margin:6px 0 0">Demo: enter any 6 digits.</p>
        <div class="field hide" id="nmW" style="margin-top:12px"><label for="nm">Your name</label><input class="inp" id="nm" autocomplete="name" placeholder="What should we call you?"></div>
        <button class="btn pri" id="doLogin" style="width:100%;margin-top:14px;min-height:50px">Log in</button>
      </div>
    </div>
    <p class="tiny muted" style="text-align:center;margin-top:14px">Just looking? <a href="index.html#free">Take the free 20-question test</a> — no login needed.</p>
  </div></div>`;

  $("#sendCode").onclick = () => {
    email = $("#em").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { UI.toast("Enter a valid email address"); $("#em").focus(); return; }
    $("#emEcho").textContent = email;
    if (!Auth.knownName(email)) $("#nmW").classList.remove("hide");
    $("#st1").classList.add("hide"); $("#st2").classList.remove("hide");
    setTimeout(() => $("#code").focus(), 40);
  };
  $("#chEm").onclick = ev => { ev.preventDefault(); $("#st2").classList.add("hide"); $("#st1").classList.remove("hide"); };
  $("#doLogin").onclick = () => {
    if (!/^\d{6}$/.test($("#code").value.trim())) { UI.toast("Enter the 6-digit code"); return; }
    let name = Auth.knownName(email);
    if (!name) { name = $("#nm").value.trim(); if (!name) { UI.toast("Tell us your name"); $("#nm").focus(); return; } }
    Auth.signIn(name, email);
    UI.toast("Welcome, " + name.split(" ")[0]);
    setTimeout(() => location.href = "portal.html", 350);
  };
})();
