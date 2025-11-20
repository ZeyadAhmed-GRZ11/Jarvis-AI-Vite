
export function speak(text) {
  const text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.volume = 1;
  text_speak.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(text_speak);
}

export function CheckMyBirthday(){
   const saveMyBirthday = localStorage.getItem("jarvis_birthday");
   if(!saveMyBirthday) return;

   const today = new Date();
   const day = today.getDate();
   const month = today.getMonth() + 1;

   const [year, savemonth, saveday] = saveMyBirthday.split("-");

  const sir = localStorage.getItem("jarvis_username");

   if(Number(saveday) == day && Number(savemonth) == month){
      speak(` Happy Birthday my Boss!, ${sir} I wish you a wonderful year ahead filled with success and happiness! `);
   }
}

export function wishMe() {
  speak("Initializing JARVIS...");
  speak("AI System is activated...");

  const hour = new Date().getHours();
  if (hour < 12) {
    speak("Good Morning Boss...");
  } else if (hour < 17) {
    speak("Good Afternoon Master...");
  } else {
    speak("Good Evening Sir...");
  }

  CheckMyBirthday();
}

export function StopSystem(message, setContent) {
  if (message.includes("protocol") || message.includes("stop system")) {
    setContent("Closing system...");
    speak("System shutting down... Goodbye!");
    setTimeout(() => {
      window.location.href = "about:blank";
    }, 2000);
  } else {
    speak("Something went wrong, Sir.");
  }
}

function openSite(url, label) {
  window.open(url, "_blank");
  speak(`Opening ${label}...`);
}

export function takeCommand(message, setContent) {
  const msg = message.toLowerCase();

  if (msg.includes("jarvis") || msg.includes("jervis") || msg.includes("hey")) {
    speak("Hello Sir, How May I Help You?");
  } else if (msg.includes("open google")) {
    openSite("https://google.com", "Google");
  } else if (msg.includes("open youtube")) {
    openSite("https://youtube.com", "Youtube");
  } else if (msg.includes("open facebook")) {
    openSite("https://facebook.com", "Facebook");
  } else if (msg.includes("open pixels")) {
    openSite("https://www.pexels.com/", "Pexels");
  } else if (msg.includes("github")) {
    openSite("https://github.com/ZeyadAhmed-GRZ11", "GitHub");
  } else if (msg.includes("sketchfab")) {
    openSite("https://sketchfab.com", "Sketchfab");
  } else if (msg.includes("time")) {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    speak(`The current time is ${time}`);
  } else if (msg.includes("date")) {
    const date = new Date().toLocaleDateString([], { month: "short", day: "numeric" });
    speak(`Today's date is ${date}`);
  } else if (
    msg.includes("what is") ||
    msg.includes("who is") ||
    msg.includes("what are")
  ) {
    const query = encodeURIComponent(msg); // Encode the entire message
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
    speak(`This is what I found on the internet regarding ${message}`);
  } else if (msg.includes("stop system") || msg.includes("protocol zero")) {
    StopSystem(msg, setContent);
  } else {
    const query = encodeURIComponent(msg);
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
    speak(`I found some information for ${message} on Google`);
  }
}

export function calls(message) {
  const msg = message.toLowerCase();
  if (msg.includes("thank you") || msg.includes("thanks")) {
    speak("My Pleasure Sir...");
  } else if (msg.includes("tell me who are you")) {
    speak("I am your assistant sir...");
  }
}

let canTakeCommand = true;

export function initRecognition(setContent) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.onresult = (event) => {
    // قراءة قيمة cooldown من localStorage
    const savedCooldown = localStorage.getItem("jarvis_cooldown");
    const cooldown = savedCooldown ? Number(savedCooldown) : 30000; // افتراضي 30 ثانية

    if (!canTakeCommand && cooldown !== 0) {
      setContent("Please wait... System cooling down.");
      return;
    }

    const transcript = event.results[event.resultIndex][0].transcript;
    setContent(transcript);

    takeCommand(transcript, setContent);
    calls(transcript);

    // تطبيق منطق الانتظار حسب قيمة cooldown
    if (cooldown === 0) {
      canTakeCommand = true;
      setContent("System ready for next command.");
    } else {
      canTakeCommand = false;
      setTimeout(() => {
        canTakeCommand = true;
        setContent("System ready for next command.");
      }, cooldown);
    }
  };

  recognition.addEventListener("end", () => {
    recognition.start();
  });

  return recognition;
}