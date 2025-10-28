import React, { useState } from "react";

export default function VoiceAssistant({ stock }) {
  const [message, setMessage] = useState("Ask about your inventory…");
  const [listening, setListening] = useState(false);

  const speak = (text) => {
    const s = new SpeechSynthesisUtterance(text);
    s.lang = "en-US";
    s.rate = 1;
    window.speechSynthesis.speak(s);
  };

  const startListening = () => {
    const rec = new window.webkitSpeechRecognition();
    rec.lang = "en-US";
    rec.start();
    setListening(true);

    rec.onresult = (e) => {
      const cmd = e.results[0][0].transcript.toLowerCase();
      const item = Object.keys(stock).find((key) => cmd.includes(key));
      if (cmd.includes("stock")) {
        if (item) {
          const res = `${item} remaining: ${stock[item]} units`;
          setMessage(res);
          speak(res);
        } else {
          speak("Please mention which item.");
          setMessage("Please mention which item.");
        }
      } else {
        speak("Currently I can only tell stock info!");
        setMessage("Currently I can only tell stock info!");
      }
      setListening(false);
    };
  };

  return (
    <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg relative overflow-hidden">
      <div
        className={`absolute inset-0 ${
          listening ? "animate-pulse bg-blue-500/10" : ""
        } transition-all duration-700`}
      ></div>
      <h2 className="text-xl font-semibold mb-2 relative z-10">
        🎧 Voice Assistant
      </h2>
      <p className="mb-3 text-gray-300 relative z-10">{message}</p>
      <button
        onClick={startListening}
        disabled={listening}
        className="relative z-10 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-4 py-2 rounded-lg transition shadow-md"
      >
        {listening ? "Listening..." : "Start Listening"}
      </button>
    </div>
  );
}
