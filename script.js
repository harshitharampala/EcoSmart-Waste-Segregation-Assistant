let ecoPoints = 0;

/* ✅ Daily Eco Challenge */
const ecoChallenges = [
  "Carry a cloth bag instead of plastic today 🛍️",
  "Avoid single-use plastic spoon today 🥄",
  "Switch off lights when leaving the room 💡",
  "Use a refillable water bottle today 🚰",
  "Segregate all waste correctly for 1 day ✅",
  "Tell 1 friend about waste segregation ♻️",
  "Use both sides of paper today 📄"
];

/* ✅ Campus Disposal Points */
const disposalPoints = {
  "Hostel A": "Wet/Dry bins near Hostel A entrance | E-waste box at security desk",
  "Hostel B": "Wet/Dry bins near Hostel B mess area | E-waste box near reception",
  "Block A": "Bins near Block A staircase | E-waste box near admin office",
  "Block B": "Bins near Block B parking | E-waste box in lab corridor",
  "Library": "Bins near library gate | E-waste box near help desk",
  "Canteen": "Bins near canteen exit | E-waste box near cash counter"
};

/* ✅ Badge System */
function getBadge(points) {
  if (points < 10) return "🥉 Bronze";
  if (points < 25) return "🥈 Silver";
  return "🥇 Gold";
}

/* ✅ Default known items (optional) */
const defaultWasteDB = {
  "banana peel": {
    bin: "Wet Waste 🟢",
    reason: "It is biodegradable kitchen waste.",
    harm: "If mixed with dry waste, it causes bad smell and attracts pests.",
    tip: "You can compost it for plants."
  },
  "plastic bottle": {
    bin: "Dry Waste 🔵",
    reason: "Plastic is recyclable dry waste.",
    harm: "If burned or dumped, it causes air and land pollution.",
    tip: "Rinse and crush before recycling."
  },
  "battery": {
    bin: "E-Waste 🔴",
    reason: "It contains toxic chemicals and heavy metals.",
    harm: "It can leak toxins into soil and water.",
    tip: "Drop it only in e-waste collection box."
  }
};

/* ✅ Keyword-based Waste Prediction (works for all items) */
function predictWasteByKeywords(item) {
  const text = item.toLowerCase();

  const wetKeywords = [
    "banana", "peel", "food", "leftover", "vegetable", "fruit",
    "rice", "bread", "tea", "coffee", "egg", "leaf", "meat", "fish"
  ];

  const dryKeywords = [
    "plastic", "packet", "wrapper", "paper", "newspaper", "cardboard",
    "box", "bag", "bottle", "glass", "metal", "can", "tin", "cup"
  ];

  const eWasteKeywords = [
    "battery", "charger", "mobile", "phone", "laptop", "earphone",
    "headphone", "mouse", "keyboard", "remote", "bulb", "tube light", "tv"
  ];

  for (let w of eWasteKeywords) {
    if (text.includes(w)) {
      return {
        bin: "E-Waste 🔴",
        reason: "This item contains electronic parts.",
        harm: "Wrong disposal may leak toxic chemicals and harm the environment.",
        tip: "Put it only in the E-waste collection box."
      };
    }
  }

  for (let w of wetKeywords) {
    if (text.includes(w)) {
      return {
        bin: "Wet Waste 🟢",
        reason: "This item is biodegradable organic waste.",
        harm: "If mixed with dry waste, it causes smell and attracts insects.",
        tip: "Use composting if possible."
      };
    }
  }

  for (let w of dryKeywords) {
    if (text.includes(w)) {
      return {
        bin: "Dry Waste 🔵",
        reason: "This item is recyclable/non-biodegradable dry waste.",
        harm: "If mixed with wet waste, recycling becomes difficult.",
        tip: "Keep it clean and dry before disposal."
      };
    }
  }

  return {
    bin: "Unknown Item ❓",
    reason: "This item needs manual verification.",
    harm: "Wrong disposal may cause pollution.",
    tip: "Check local recycling rules for correct disposal."
  };
}

/* ✅ Custom Items (Saved Forever) */
function getCustomItems() {
  const saved = localStorage.getItem("customWasteItems");
  return saved ? JSON.parse(saved) : {};
}

function setCustomItems(obj) {
  localStorage.setItem("customWasteItems", JSON.stringify(obj));
}

function renderSavedItems() {
  const list = document.getElementById("savedItemsList");
  const customItems = getCustomItems();

  list.innerHTML = "";

  const keys = Object.keys(customItems);

  if (keys.length === 0) {
    list.innerHTML = "<li>No custom items saved yet.</li>";
    return;
  }

  keys.sort().forEach((k) => {
    const li = document.createElement("li");
    li.innerText = `${k} → ${customItems[k].bin}`;
    list.appendChild(li);
  });
}

function saveCustomItem() {
  const item = document.getElementById("newItemInput").value.trim().toLowerCase();
  const bin = document.getElementById("newItemBin").value;
  const msg = document.getElementById("saveMsg");

  if (!item) {
    msg.innerText = "❌ Please enter an item name!";
    return;
  }

  const customItems = getCustomItems();

  customItems[item] = {
    bin: bin,
    reason: "User added custom item.",
    harm: "Wrong disposal may cause pollution.",
    tip: "Dispose carefully and follow campus rules."
  };

  setCustomItems(customItems);

  msg.innerText = `✅ Saved "${item}" successfully!`;
  document.getElementById("newItemInput").value = "";

  renderSavedItems();
}

function clearAllCustomItems() {
  localStorage.removeItem("customWasteItems");
  document.getElementById("saveMsg").innerText = "🗑️ All saved items cleared!";
  renderSavedItems();
}

/* ✅ Daily Challenge System */
function loadDailyChallenge() {
  const today = new Date().toDateString();
  const savedDate = localStorage.getItem("challengeDate");
  const savedChallenge = localStorage.getItem("dailyChallenge");
  const completed = localStorage.getItem("challengeCompleted");

  if (savedDate !== today) {
    const randomChallenge = ecoChallenges[Math.floor(Math.random() * ecoChallenges.length)];
    localStorage.setItem("challengeDate", today);
    localStorage.setItem("dailyChallenge", randomChallenge);
    localStorage.setItem("challengeCompleted", "no");

    document.getElementById("dailyChallengeText").innerText = randomChallenge;
    document.getElementById("challengeStatus").innerText = "";
  } else {
    document.getElementById("dailyChallengeText").innerText = savedChallenge;
    if (completed === "yes") {
      document.getElementById("challengeStatus").innerText = "✅ Challenge already completed today!";
    }
  }
}

function completeChallenge() {
  const completed = localStorage.getItem("challengeCompleted");

  if (completed === "yes") {
    document.getElementById("challengeStatus").innerText = "✅ Already completed!";
    return;
  }

  ecoPoints += 10;
  localStorage.setItem("challengeCompleted", "yes");
  document.getElementById("challengeStatus").innerText = "🎉 Great! You earned +10 Eco Points!";

  const resultCard = document.getElementById("resultCard");
  if (!resultCard.classList.contains("hidden")) {
    document.getElementById("points").innerText = ecoPoints;
    document.getElementById("badge").innerText = getBadge(ecoPoints);
  }
}

/* ✅ Voice Input */
function startVoiceInput() {
  const voiceStatus = document.getElementById("voiceStatus");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    voiceStatus.innerText = "❌ Voice input not supported. Please use Google Chrome.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = false;

  voiceStatus.innerText = "🎤 Listening... Speak the waste item";

  recognition.start();

  recognition.onresult = function (event) {
    const spokenText = event.results[0][0].transcript.toLowerCase();
    document.getElementById("wasteInput").value = spokenText;
    voiceStatus.innerText = `✅ You said: "${spokenText}"`;
    checkWaste();
  };

  recognition.onerror = function () {
    voiceStatus.innerText = "❌ Voice not recognized. Try again slowly.";
  };
}

/* ✅ MAIN FUNCTION */
function checkWaste() {
  const input = document.getElementById("wasteInput").value.trim().toLowerCase();
  const location = document.getElementById("userLocation").value;

  const resultCard = document.getElementById("resultCard");
  resultCard.classList.remove("hidden");

  document.getElementById("itemName").innerText = input || "Not entered";
  document.getElementById("nearest").innerText = disposalPoints[location];

  if (!input) {
    document.getElementById("binType").innerText = "-";
    document.getElementById("reason").innerText = "-";
    document.getElementById("harm").innerText = "-";
    document.getElementById("tip").innerText = "-";
    document.getElementById("points").innerText = ecoPoints;
    document.getElementById("badge").innerText = getBadge(ecoPoints);
    return;
  }

  // ✅ First Priority: Custom saved item
  const customItems = getCustomItems();
  let result = null;

  if (customItems[input]) {
    result = customItems[input];
    ecoPoints += 6; // extra points for custom saved items ✅
  } 
  // ✅ Second: default DB
  else if (defaultWasteDB[input]) {
    result = defaultWasteDB[input];
    ecoPoints += 5;
  } 
  // ✅ Third: keyword prediction
  else {
    result = predictWasteByKeywords(input);
    ecoPoints += 5;
  }

  document.getElementById("binType").innerText = result.bin;
  document.getElementById("reason").innerText = result.reason;
  document.getElementById("harm").innerText = result.harm;
  document.getElementById("tip").innerText = result.tip;

  document.getElementById("points").innerText = ecoPoints;
  document.getElementById("badge").innerText = getBadge(ecoPoints);
}

/* ✅ Run on page load */
window.onload = function () {
  loadDailyChallenge();
  renderSavedItems();
};
