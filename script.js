(function () {
  "use strict";

  // (1) The array of names.
  var names = [
    "John",
    "Sarah",
    "James",
    "Michael",
    "Jennifer",
    "David"
  ];

  // (2) Loop through every name.
  for (var i = 0; i < names.length; i++) {
    var currentName = names[i];

    // Grab the first character and force it to lowercase so that "John" and "john" are treated the same way.
    var firstLetter = currentName.charAt(0).toLowerCase();

    // (3) if/else decision based on that first letter.
    if (firstLetter === "j") {
      // (4) Call the Goodbye library.
      byeSpeaker.speak(currentName);
    } else {
      // (5) Call the Hello library.
      helloSpeaker.speak(currentName);
    }
  }
})();

(function () {
  "use strict";
 
  var form          = document.getElementById("greeting-form");
  var input         = document.getElementById("name-input");
  var output        = document.getElementById("greeting-output");
  var character     = document.getElementById("character");
  var particleLayer = document.getElementById("particles");
  var historyList   = document.getElementById("history-list"); 
  
  if (!form || !input || !output || !character || !particleLayer || !historyList) {
    console.error("One or more expected elements are missing from index.html.");
    return;
  }

  function classifyName(name) {
    var first = name.trim().charAt(0).toLowerCase();
    return first === "j" ? "goodbye" : "hello";
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  
  function resetCharacter() {
    character.classList.remove("wave", "farewell");
    // Reading offsetWidth forces the browser to recalculate layout,
    // which is how we "restart" the CSS animation cleanly.
    void character.offsetWidth;
  }
  
  function spawnParticles(kind) {
    var symbols = kind === "hello"
      ? ["♡", "✿", "✦", "❀"]
      : ["🪶", "✧", "❋", "✩"];

    for (var i = 0; i < 12; i++) {
      var p = document.createElement("span");
      p.className = "particle " + kind;
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.left = (Math.random() * 100) + "%";
      p.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
      particleLayer.appendChild(p);

      (function (node) {
        setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 2600);
      })(p);
    }
  }

  function addHistory(displayName, kind) {
    // Remove the "No names..." placeholder on the first greeting.
    var empty = historyList.querySelector(".empty-note");
    if (empty) empty.parentNode.removeChild(empty);

    var li = document.createElement("li");
    li.className = "history-item " + kind;

    var icon = document.createElement("span");
    icon.className = "icon";
    icon.textContent = kind === "hello" ? "♡" : "🪶";

    var who = document.createElement("span");
    who.className = "who";
    who.textContent = displayName;   // textContent = safe, no HTML injection

    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = kind === "hello" ? "Hello" : "Goodbye";

    li.appendChild(icon);
    li.appendChild(who);
    li.appendChild(tag);

    // Newest entries go on top.
    historyList.insertBefore(li, historyList.firstChild);
  }

  function handleGreeting(event) {
    // Stop the form from reloading the page (default browser behavior).
    event.preventDefault();

    var raw = input.value.trim();

    // Friendly nudge for an empty submission.
    if (raw === "") {
      output.className = "greeting-output show";
      output.textContent = "Please whisper a name first...";
      return;
    }

    // Same rule as Part A.
    var kind = classifyName(raw);

    // Title-case the name for display: "james" → "James"
    var displayName = raw.charAt(0).toUpperCase() + raw.slice(1);

    output.className = "greeting-output show " + kind;
    output.textContent = kind === "hello"
      ? "Hello, " + displayName + " ♡"
      : "Goodbye, " + displayName + " ♡";

    resetCharacter();
    if (kind === "hello") {
      character.classList.add("wave");
    } else {
      character.classList.add("farewell");
    }
    spawnParticles(kind);

    // -------- Update the history list --------
    addHistory(displayName, kind);

    if (kind === "goodbye") {
      byeSpeaker.speak(displayName);
    } else {
      helloSpeaker.speak(displayName);
    }

    // Clear the input and focus it again so it's ready for the
    // next name without the user having to click back into it.
    input.value = "";
    input.focus();
  }

  form.addEventListener("submit", handleGreeting);

})();
