import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
export function RequestAirdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  async function requestAirdrop() {
    let amount = Number(document.getElementById("amount").Value);
    await connection.requestAirdrop(
      wallet.publicKey,
      amount * LAMPORTS_PER_SOL,
    );
    alert("Airdropped" + amount + "SOL to " + wallet.publicKey.toBase58());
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
      <br />
      <input
        style={inputStyle}
        id="amount"
        type="text"
        placeholder="AMOUNT"
      />{" "}
      <br />
      <button style={buttonStyle} onClick={requestAirdrop}>
        Request Airdrop
      </button>
    </div>
  );
}
