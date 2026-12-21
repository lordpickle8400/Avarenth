/* Meridian loader.
   Layout:
     app.js, rules.js ...        the base system (always on, every tier)
     packs/<world>.js            data about one world (Avarenth is the first)
     modules/<addon>.js          one file per add-on (maps, worlds, writer, ai, tabletop, storage)
     campaigns/<campaign>.js     one table's own setup, kept apart from the world and the engine
   Files are not locks: the database decides which add-ons an account has. This only loads what is needed. */
(function (g) {
  'use strict';
  var M = g.MERIDIAN = g.MERIDIAN || {};
  M.modules = M.modules || {};      // add-on code registers itself here
  M.campaigns = M.campaigns || {};  // campaign layers register themselves here
  M.flags = M.flags || {};          // add-on switches for the signed-in account (filled from the database later)
  var pending = {};
  M.has = function (name) { return !!M.flags[name]; };
  M.load = function (name) {
    if (M.modules[name]) return Promise.resolve(M.modules[name]);
    if (pending[name]) return pending[name];
    pending[name] = new Promise(function (ok, bad) {
      var s = document.createElement('script');
      s.src = './modules/' + name + '.js';
      s.onload = function () { ok(M.modules[name]); };
      s.onerror = function () { delete pending[name]; bad(new Error('Add-on ' + name + ' failed to load')); };
      document.head.appendChild(s);
    });
    return pending[name];
  };
})(window);
