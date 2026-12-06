(function (window) {
  "use strict";

  var helloSpeaker = {};
  var speakWord = "Hello";          // private — not accessible from script.js

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // FIX (the original buggy version used a different name here,
  // e.g. "HelloSpeaker" with a capital H, which caused a ReferenceError
  // in script.js). Must match exactly what script.js calls.
  window.helloSpeaker = helloSpeaker;

})(window);
