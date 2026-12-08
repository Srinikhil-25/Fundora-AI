
import { Link } from "react-router-dom";
import { ArrowLeft, BrainCircuit } from "lucide-react";
import Chat from "../components/Chat";

export default function ChatPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#080d19",
        padding: "25px 20px",
        color: "#ffffff"
      }}
    >
      <nav
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <Link
          to="/"
          style={{
            color: "#ffffff",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: "700"
          }}
        >
          <BrainCircuit color="#818cf8" size={28} />
          FUNDORA AI
        </Link>

        <Link
          to="/"
          style={{
            color: "#a5b4fc",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </nav>

      <Chat />
    </main>
  );
}
