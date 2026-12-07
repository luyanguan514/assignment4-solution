(function (window) {
  "use strict";

  var byeSpeaker = {};
  var speakWord = "Goodbye";        // one word, capital G — matches expected output

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };
  window.byeSpeaker = byeSpeaker;

})(window);
