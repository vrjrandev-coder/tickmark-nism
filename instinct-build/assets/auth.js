/* Tickmark (Instinct build) — prototype auth. Demo login only: no backend, no real accounts yet. */
"use strict";
const Auth = (() => {
  const get = (k, d) => { try { const v = localStorage.getItem("tmk2_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem("tmk2_" + k, JSON.stringify(v)); } catch (e) {} };
  const user = () => get("user", null);
  function signIn(name, email) {
    const u = { name: String(name).trim(), email: String(email).trim().toLowerCase(), at: Date.now() };
    set("user", u);
    const known = get("users", {}); known[u.email] = u.name; set("users", known);
    return u;
  }
  const knownName = email => get("users", {})[String(email).trim().toLowerCase()] || null;
  function signOut() { try { localStorage.removeItem("tmk2_user"); } catch (e) {} }
  return { user, signIn, signOut, knownName };
})();
