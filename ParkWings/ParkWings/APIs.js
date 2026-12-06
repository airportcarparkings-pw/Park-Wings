/* ==========================================================
   ParkWings - APIs.js  (the "Features" file)
   Browser-API helpers used by index.html through window.PW_API
   ========================================================== */
(function () {
  const API = {};

  /* ---- 1. Notification API: shows a notification from the browser ---- */
  API.notify = async function (title, body) {
    if (!("Notification" in window)) return false;                 // browser has no support
    if (Notification.permission === "default") await Notification.requestPermission();
    if (Notification.permission !== "granted") return false;       // user said no
    new Notification(title, { body: body, icon: "Visuals/favicon-64.png" });
    return true;
  };

  /* ---- 2. Web Storage API ----
     localStorage keeps data after the browser closes,
     sessionStorage keeps it only until the tab closes. */
  API.store = {
    get: function (key, fallback, session) {
      try {
        const raw = (session ? sessionStorage : localStorage).getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value, session) {
      try { (session ? sessionStorage : localStorage).setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }                                  // storage full or blocked
    }
  };

  /* ---- 3. Fetch API: GET and POST helpers ----
     Replace ENDPOINT with your own server address when it is ready. */
  API.ENDPOINT = "https://jsonplaceholder.typicode.com/posts";
  API.EMAIL_ENDPOINT = "/api/send-booking-confirmation";
  API.http = {
    get: async function (url) {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Request failed (" + res.status + ")");
      return res.json();
    },
    post: async function (url, data) {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Request failed (" + res.status + ")");
      return res.json();
    }
  };

  /* ---- 4. Clipboard API: copy and read text ---- */
  API.clipboard = {
    copy: async function (text) {
      try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
    },
    read: async function () {
      try { return await navigator.clipboard.readText(); } catch (e) { return null; }
    }
  };

  /* ---- 5. Network API: online / offline status ---- */
  API.network = {
    isOnline: function () { return navigator.onLine; },
    watch: function (callback) {                                   // callback(true | false)
      const on = function () { callback(true); }, off = function () { callback(false); };
      window.addEventListener("online", on);
      window.addEventListener("offline", off);
      return function () { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
    }
  };

  window.PW_API = API;
})();
