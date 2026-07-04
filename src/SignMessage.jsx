import { ed25519 } from "@noble/curves/ed25519";
import { useWallet } from "@solana/wallet-adapter-react";
import bs58 from "bs58";
import React from "react";
export function SignMessage() {
  const { publicKey, signMessage } = useWallet();
  async function onClick() {
    if (!publicKey) throw new Error("Wallet not connected!");
    if (!signMessage)
      throw new Error("Wallet does not support message signing!");

    const message = document.getElementById("message").value;
    const encodedMessage = new TextEncoder().encode(message);
    const signature = await signMessage(encodedMessage);

    if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes()))
      throw new Error("Message signature invalid!");
    alert("success", `Message signature: ${bs58.encode(signature)}`);
  }

  const buttonStyle = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  padding: "12px 24px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.4)",
};
const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  margin: "10px 0",
  border: "2px solid #334155",
  borderRadius: "10px",
  backgroundColor: "#1e293b",
  color: "#fff",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box",
  transition: "0.3s ease",
};
  return (
    <div>
      <input style={inputStyle} id="message" type="text" placeholder="Message" />
      <button style={buttonStyle} onClick={onClick}>Sign Message</button>
    </div>
  );
}
