/* Builds an Unsplash stock-photo URL from a photo id.
   Loaded before the config and data files. Local files can be used directly instead,
   e.g. "assets/images/services/fade.jpg". */
window.unsplash = function (id) {
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=75";
};
