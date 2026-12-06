(function () {
  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];
  var listEl = document.getElementById("name-list");

  for (var i = 0; i < names.length; i++) {
    var firstLetter = names[i].charAt(0).toLowerCase();
    
    // Create the chip
    var chip = document.createElement("span");
    chip.className = "name-chip";
    chip.textContent = names[i];

    if (firstLetter === "j") {
      byeSpeaker.speak(names[i]);
      chip.classList.add("goodbye");
    } else {
      helloSpeaker.speak(names[i]);
      chip.classList.add("hello");
    }

    if (listEl) {
      listEl.appendChild(chip);
    }
  }
})();
