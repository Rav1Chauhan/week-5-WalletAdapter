import React, { useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";

import { RequestAirdrop } from "./RequestAirdrop";
import { SendTokens } from "./SendToken";
import { ShowSolBalance } from "./ShowSolBalance";
import { SignMessage } from "./SignMessage";

function App() {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div
            style={{
              minHeight: "100vh",
              background: "linear-gradient(135deg, #0f172a, #1e293b)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "30px",
              color: "white",
              fontFamily: "Arial, sans-serif",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "650px",
                background: "#1e293b",
                borderRadius: "20px",
                padding: "30px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
              }}
            >
              <h1
                style={{
                  textAlign: "center",
                  marginBottom: "25px",
                  color: "#38bdf8",
                }}
              >
                Wallet Adapter
              </h1>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "25px",
                }}
              >
                <WalletMultiButton />
                <WalletDisconnectButton />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    background: "#334155",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3>Airdrop</h3>
                  <RequestAirdrop />
                </div>

                <div
                  style={{
                    background: "#334155",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3>Send SOL</h3>
                  <SendTokens />
                </div>
                <div
                  style={{
                    background: "#334155",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3>Sign Message</h3>
                  <SignMessage />
                </div>
                <div
                  style={{
                    background: "#334155",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3>Wallet Balance</h3>
                  <ShowSolBalance />
                </div>
              </div>
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;
