/* Campaign layer: The Dornish Isles (Robert's table).
   Holds this table's own setup, apart from the Avarenth world pack and the engine.
   Live play (coins, stash, quest progress, who holds Briarholt) stays in the database. */
(function (g) {
  'use strict';
  var M = g.MERIDIAN = g.MERIDIAN || {};
  M.campaigns = M.campaigns || {};
  M.campaigns['dornish-isles'] = { id: 'dornish-isles', name: 'The Dornish Isles', world: 'avarenth' };
})(window);
