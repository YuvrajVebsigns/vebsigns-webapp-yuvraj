import { useEffect, useRef, useState } from "react";
import { Bot, LoaderCircle, MessageCircle, Send, X } from "lucide-react";

const chatApiUrl = import.meta.env.DEV
    ? "/api/chat"
    : (
          import.meta.env.VITE_CHATBOT_API_URL ||
          "https://vebsigns-bot.onrender.com/chat"
      ).trim();

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [context, setContext] = useState(null);
    const [messages, setMessages] = useState([
        {
            id: "welcome",
            role: "assistant",
            text: chatApiUrl
                ? "Hi! How can I help you today?"
                : "Thanks for stopping by! Our chat assistant will be available soon.",
        },
    ]);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isOpen, isSending]);

    const sendMessage = async (event) => {
        event.preventDefault();
        const message = input.trim();
        if (!chatApiUrl || !message || isSending) return;

        setInput("");
        setMessages((current) => [
            ...current,
            { id: `${Date.now()}-user`, role: "user", text: message },
        ]);
        setIsSending(true);

        try {
            const response = await fetch(chatApiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message, ctx: context }),
            });

            if (!response.ok) {
                throw new Error(`The chat service returned status ${response.status}.`);
            }

            const data = await response.json();
            if (typeof data.reply !== "string" || !data.reply.trim()) {
                throw new Error("The chat service response must include a non-empty reply.");
            }

            setContext(data.ctx ?? null);
            setMessages((current) => [
                ...current,
                { id: `${Date.now()}-assistant`, role: "assistant", text: data.reply },
            ]);
        } catch (error) {
            console.error("Chat request failed:", error);
            setMessages((current) => [
                ...current,
                {
                    id: `${Date.now()}-error`,
                    role: "assistant",
                    text: "Sorry, I couldn't reach the chat service. Please try again.",
                },
            ]);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
            {isOpen && (
                <section
                    aria-label="Website chat"
                    className="flex h-[70vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                    style={{ maxHeight: "calc(100dvh - 120px)" }}
                >
                    <header className="flex items-center justify-between bg-[#102f4b] px-4 py-3 text-white">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                                <Bot size={22} />
                            </span>
                            <div>
                                <h2 className="font-bold">Vebsigns Assistant</h2>
                                <p className="text-xs text-white/75">
                                    {chatApiUrl ? "Here to help" : "Coming soon"}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            className="rounded-full p-2 transition hover:bg-white/15"
                        >
                            <X size={20} />
                        </button>
                    </header>

                    <div
                        aria-live="polite"
                        className="flex-1 space-y-3 overflow-y-auto bg-[#faf7ef] p-4"
                    >
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                    message.role === "user"
                                        ? "ml-auto rounded-br-sm bg-[#102f4b] text-white"
                                        : "mr-auto rounded-bl-sm border border-[#e9e3d8] bg-white text-slate-800"
                                }`}
                            >
                                {message.text}
                            </div>
                        ))}
                        {isSending && (
                            <div className="mr-auto flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#e9e3d8] bg-white px-4 py-3 text-sm text-slate-500">
                                <LoaderCircle className="animate-spin" size={16} />
                                Thinking…
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {chatApiUrl ? (
                        <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-200 bg-white p-3">
                            <label className="sr-only" htmlFor="chat-message">
                                Type your message
                            </label>
                            <input
                                id="chat-message"
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                placeholder="Type your message..."
                                autoComplete="off"
                                className="min-w-0 flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-[#102f4b] focus:ring-2 focus:ring-[#102f4b]/15"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isSending}
                                aria-label="Send message"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102f4b] text-white transition hover:bg-[#17466b] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={17} />
                            </button>
                        </form>
                    ) : (
                        <div
                            role="status"
                            className="border-t border-slate-200 bg-white px-4 py-3 text-center text-sm text-slate-500"
                        >
                            Chat support is coming soon.
                        </div>
                    )}
                </section>
            )}

            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? "Close chat" : "Open chat"}
                aria-expanded={isOpen}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-white bg-[#15042E] text-white shadow-lg transition hover:scale-105 hover:bg-[#42C897] focus:outline-none focus:ring-4 focus:ring-[#b20d12]/25"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={25} />}
            </button>
        </div>
    );
};

export default ChatWidget;
