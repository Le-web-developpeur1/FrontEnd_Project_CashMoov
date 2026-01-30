"use client";
import { useState } from 'react';

export function Chatbot() {

    const [messages, setMessages] = useState([
        { sender: "bot", text: "Bonjour 👋 Comment puis-je vous aider aujourd'hui ?"}
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return ;

        const userMessage = { sender: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const reponse = await fetch('http://localhost:3000/api/chat', {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({ message: input }),
            });

            const data = await reponse.json();

            const botMessage = { sender: "bot", text: data.reply };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Désolé, une erreur est survenue."}
            ]);
        }

        setLoading(false);
    };

    return (
        <div className="w-[90vw] max-w-md bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
      
          {/* Header */}
          <div className="bg-[#2A4793] text-white p-4 font-semibold text-lg">
            Cash Moov Assistant 🤖
          </div>
      
          {/* Messages */}
          <div className="h-[450px] overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`px-4 py-2 rounded-xl max-w-[75%] text-sm shadow ${
                  msg.sender === "user"
                    ? "bg-[#2A4793] text-white rounded-br-none ml-auto"
                    : "bg-white text-gray-800 border rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            ))}
      
            {loading && (
              <div className="flex justify-start">
                <div className="px-4 py-2 bg-white border rounded-xl text-gray-500 text-sm animate-pulse">
                  Le bot écrit…
                </div>
              </div>
            )}
          </div>
      
          {/* Input */}
            <div className="p-4 bg-white border-t flex flex-col sm:flex-row gap-2">
                <input
                    type="text"
                    className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2A4793]"
                    placeholder="Écrire un message…"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />

                <button
                    onClick={sendMessage}
                    className="bg-[#2A4793] text-white px-4 py-2 rounded-xl hover:bg-[#1f356d] transition w-full sm:w-auto"
                >
                    Envoyer
                </button>
            </div>

        </div>
);
}
      





export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">

      <button
  onClick={() => setOpen(!open)}
  className={`rounded-full shadow-xl flex items-center justify-center text-white transition cursor-pointer
    ${open 
      ? "w-8 h-8 bg-[#2A4793] text-lg"      
      : "w-14 h-14 bg-[#2A4793] text-3xl"   
    }
  `}
>
  {open ? "✖" : "💬"}
</button>


      {open && !showChat && (
        <div className="mt-4 w-[90vw] max-w-sm bg-white shadow-2xl rounded-2xl p-6 animate-slide-up">

          <h3 className="text-xl font-semibold text-gray-900">Bonjour 👋</h3>
          <p className="text-gray-600 mt-1">
            Comment pouvons‑nous vous aider ?
          </p>

          {/* Boutons rapides */}
          <div className="mt-4 space-y-3">
            <button
              onClick={() => setShowChat(true)}
              className="w-full bg-[#2A4793] text-white py-3 rounded-xl font-medium hover:bg-[#1f356d] transition"
            >
              Envoyer un message
            </button>

            <button className="w-full border py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition">
              Trouver une réponse
            </button>
          </div>

          {/* FAQ */}
          <div className="mt-6 space-y-3">
            <p className="text-gray-700 font-medium">Questions fréquentes</p>

            <div className="text-sm text-gray-600 space-y-2">
              <p className="hover:text-[#2A4793] cursor-pointer">
                Quels sont les frais CashMoov ?
              </p>
              <p className="hover:text-[#2A4793] cursor-pointer">
                Comment envoyer de l’argent ?
              </p>
              <p className="hover:text-[#2A4793] cursor-pointer">
                Comment changer mon code secret ?
              </p>
              <p className="hover:text-[#2A4793] cursor-pointer">
                Où trouver un point CashMoov ?
              </p>
            </div>
          </div>
        </div>
      )}

      {open && showChat && (
        <div className="mt-4 animate-slide-up">
          <Chatbot />
        </div>
      )}
    </div>
  );
}
