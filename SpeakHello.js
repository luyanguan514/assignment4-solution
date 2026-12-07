(function (window) {
  "use strict";

  var helloSpeaker = {};
  var speakWord = "Hello";          // private — not accessible from script.js

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  window.helloSpeaker = helloSpeaker;

})(window);
