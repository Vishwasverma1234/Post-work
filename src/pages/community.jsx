import { useSocket } from "../context/socketContext";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Community() {
  const socket = useSocket();
  const [msg, setMsg] = useState("");
  const [list, setList] = useState([]);

  // load historical messages
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get("http://localhost:5000/api/messages/all");
      setList(res.data || []);
    };
    fetch();
  }, []);

  // subscribe to realtime messages
  useEffect(() => {
    socket.on("receiveMessage", (m) => {
      setList((p) => [...p, m]);
    });
    return () => socket.off("receiveMessage");
  }, [socket]);

  const send = () => {
    if (!msg) return;
    socket.emit("sendMessage", msg);
    setMsg("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Community Chat</h2>
      <div style={{ maxHeight: "60vh", overflowY: "auto", marginBottom: 10 }}>
        {list.map((m, i) => (
          <p key={i}>{m}</p>
        ))}
      </div>
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        style={{ width: "70%", padding: 8 }}
      />
      <button onClick={send} style={{ padding: 8, marginLeft: 4 }}>
        Send
      </button>
    </div>
  );
}
