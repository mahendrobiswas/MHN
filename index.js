import { useState } from "react";

export default function Home() {
  const [token, setToken] = useState("");
  const [uid, setUid] = useState("");
  const [limit, setLimit] = useState("");
  const [result, setResult] = useState("");

  const addFriend = async () => {
    setResult("Processing...");
    const res = await fetch("/api/add-friend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, uid, limit }),
    });
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  };

  const removeFriend = async () => {
    setResult("Processing...");
    const res = await fetch("/api/remove-friend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  };

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", color: "white", padding: 20 }}>
      <h1 style={{ textAlign: "center", fontSize: 32 }}>🔥 Mahendro Style 🔥</h1>

      <div style={{ maxWidth: 400, margin: "40px auto" }}>
        <input placeholder="Token" value={token}
          onChange={(e) => setToken(e.target.value)} style={inputStyle} />

        <input placeholder="UID" value={uid}
          onChange={(e) => setUid(e.target.value)} style={inputStyle} />

        <input placeholder="Limit" value={limit}
          onChange={(e) => setLimit(e.target.value)} style={inputStyle} />

        <button onClick={addFriend} style={btnStyle}>Add Friend</button>
        <button onClick={removeFriend} style={btnStyleRed}>Remove Friend</button>

        <pre style={{ background: "#020617", padding: 10, marginTop: 20 }}>
          {result}
        </pre>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  borderRadius: 5,
};

const btnStyle = {
  width: "100%",
  padding: 10,
  background: "#22c55e",
  border: "none",
  marginBottom: 10,
  cursor: "pointer",
};

const btnStyleRed = {
  ...btnStyle,
  background: "#ef4444",
};
