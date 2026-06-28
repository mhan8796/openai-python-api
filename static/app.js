const { useMemo, useState } = React;

function ChatApp() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hi. Ask me anything and I will answer through your Flask backend."
        }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const canSend = useMemo(
        () => input.trim().length > 0 && !isLoading,
        [input, isLoading]
    );

    async function sendMessage(event) {
        event.preventDefault();

        const userMessage = input.trim();
        if (!userMessage) {
            return;
        }

        setMessages((current) => [
            ...current,
            { role: "user", text: userMessage }
        ]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: userMessage })
            });
            const data = await response.json();

            setMessages((current) => [
                ...current,
                {
                    role: "assistant",
                    text: response.ok ? data.reply : data.error
                }
            ]);
        } catch (error) {
            setMessages((current) => [
                ...current,
                {
                    role: "assistant",
                    text: "Could not reach the Flask backend."
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    }

    return React.createElement(
        "main",
        { className: "shell" },
        React.createElement(
            "section",
            { className: "chat" },
            React.createElement(
                "header",
                { className: "chat-header" },
                React.createElement(
                    "div",
                    null,
                    React.createElement("p", { className: "eyebrow" }, "Flask backend"),
                    React.createElement("h1", null, "Talk to ChatGPT")
                ),
                React.createElement(
                    "span",
                    { className: "status" },
                    React.createElement("span", { className: "status-dot" }),
                    "Live"
                )
            ),
            React.createElement(
                "div",
                { className: "messages" },
                messages.map((message, index) =>
                    React.createElement(
                        "article",
                        {
                            key: index,
                            className: `message ${message.role}`
                        },
                        React.createElement("span", null, message.role),
                        React.createElement("p", null, message.text)
                    )
                ),
                isLoading &&
                    React.createElement(
                        "article",
                        { className: "message assistant loading" },
                        React.createElement("span", null, "assistant"),
                        React.createElement("p", null, "Thinking...")
                    )
            ),
            React.createElement(
                "form",
                { className: "composer", onSubmit: sendMessage },
                React.createElement("textarea", {
                    value: input,
                    onChange: (event) => setInput(event.target.value),
                    placeholder: "Ask ChatGPT something...",
                    rows: 3
                }),
                React.createElement(
                    "button",
                    { disabled: !canSend, type: "submit" },
                    isLoading ? "Sending" : "Send"
                )
            )
        )
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(
    React.createElement(ChatApp)
);
