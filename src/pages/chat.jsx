import { useSocket } from "../context/SocketContext";
import { useState } from "react";

export default function Chat() {
  const socket = useSocket();
  const [msg, setMsg] = useState("");
  const [list, setList] = useState([]);

  socket.on("receiveMessage", (m) => {
    setList((p) => [...p, m]);
  });

  return (
    <>
      {list.map((m, i) => <p key={i}>{m}</p>)}
      <input onChange={e => setMsg(e.target.value)} />
      <button onClick={() => socket.emit("sendMessage", msg)}>Send</button>
    </>
  );
}