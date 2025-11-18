export function speak(text) {
  const text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.volume = 1;
  text_speak.pitch = 1;
  window.speechSynthesis.cancel(); // إلغاء أي كلام سابق قبل البدء
  window.speechSynthesis.speak(text_speak);
}

// تحية حسب الوقت
export function wishMe() {
  const day = new Date();
  const hour = day.getHours();

  if (hour >= 0 && hour < 12) {
    speak("Good Morning Boss...");
  } else if (hour >= 12 && hour < 17) {
    speak("Good Afternoon Master...");
  } else {
    speak("Good Evening Sir...");
  }
}

// أوامر جارفيس
export function takeCommand(message, setContent) {
  if (message.includes("jarvis") || message.includes("jervis") || message.includes("hey")) {
    speak("Hello Sir, How May I Help You?");
  } else if (message.includes("open google")) {
    window.open("https://google.com", "_blank");
    speak("Opening Google...");
  } else if (message.includes("open youtube")) {
    window.open("https://youtube.com", "_blank");
    speak("Opening Youtube...");
  } else if (message.includes("open facebook")) {
    window.open("https://facebook.com", "_blank");
    speak("Opening Facebook...");
  } else if (message.includes("time")) {
    const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
    speak("The current time is " + time);
  } else if (message.includes("date")) {
    const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
    speak("Today's date is " + date);
  } else if (message.includes("stop system")) {
    setContent("Closing system...");
    speak("System shutting down... Goodbye!");
    setTimeout(() => {
      window.location.href = "about:blank"; 
    }, 2000);
  } else {
    window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
    speak("I found some information for " + message + " on Google");
  }
}

// ردود إضافية
export function calls(message) {
  if (message.includes("thank you") || message.includes("thanks")) {
    speak("My Pleasure Sir...");
  } else if (message.includes("who are you")) {
    speak("I am your assistant sir...");
  }
}

// التعرف الصوتي مع ميزة الانتظار دقيقة قبل أمر جديد
export function initRecognition(setContent) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  // نخلي النظام يستنى دقيقة قبل استقبال أمر جديد
  let canTakeCommand = true;

  recognition.onresult = (event) => {
    if (!canTakeCommand) {
      setContent("Please wait... System cooling down.");
      return;
    }

    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    setContent(transcript);

    takeCommand(transcript.toLowerCase(), setContent);
    calls(transcript.toLowerCase());

    canTakeCommand = false;
    setTimeout(() => {
      canTakeCommand = true;
      setContent("System ready for next command.");
    }, 60000); // 60000ms = دقيقة واحدة
  };

  recognition.addEventListener("end", () => {
    recognition.start();
  });

  return recognition;
}