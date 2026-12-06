 (function (window) {
  "use strict";

  var byeSpeaker = {};
  var speakWord = "Goodbye";        // one word, capital G — matches expected output

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // FIX (the buggy version used `window.bySpeaker` — a typo — and the
  // string "Good Bye" with a space, which produced "Good Bye John"
  // instead of "Goodbye John"). This must match exactly what script.js calls.
  window.byeSpeaker = byeSpeaker;

})(window);
