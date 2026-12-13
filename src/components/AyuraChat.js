import "./AyuraChat.css";

export default function AyuraChat() {
  return (
    <div className="ayura-chat">
      <a
        className="ayura-chat__launcher"
        href="https://ai.ayuranaturals.lk"
        aria-label="Ask Ayura Naturals"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3c-4.4 2.2-7 5.2-7 8.2 0 4.2 3.4 7.3 7.6 7.3.5 0 1 0 1.5-.1L19 21l-.7-3.2c1.6-1.3 2.7-3.2 2.7-5.4C21 7.6 17.2 4.2 12 3z" />
        </svg>
      </a>
    </div>
  );
}
