// Imports: React tools, principal conversion, and the token canister.
import React from "react";
import { useState } from "react";
import { Principal } from '@dfinity/principal';
import { token} from "../../../declarations/token";

function Balance() {
  // State: store the input, balance, symbol, and result visibility.
  const [inputValue, setInput] = useState(""); // Store the entered principal ID.
  const [balanceResult, setBalance] = useState(""); // Store the account balance.
  const [tokenSymbol, setTokenSymbol] = useState(""); // Store the token symbol.
  const [isHidden, setHidden] = useState(true); // Hide the result until the balance is checked.
  
  // Balance check: look up the account and display its balance.
  async function handleClick() {
    //console.log("Balance Button Clicked");
  const principal = Principal.fromText(inputValue); // Convert the entered text into a principal.
  const balance = await token.balanceOf(principal); // Ask the canister for the account balance.
  setBalance(balance.toLocaleString()); // Format and store the balance.
  setTokenSymbol(await token.getSymbol()); // Get and store the token symbol.
  setHidden(false); // Show the balance result.
  }

  // Display: collect a principal ID and show the result.
  return (
    <div className="window white">
      <label>Check account token balance:</label>
      <p>
        <input
          id="balance-principal-id"
          type="text"
          placeholder="Enter a Principal ID"
          value={inputValue}
          onChange={(e) => setInput(e.target.value)} // Update inputValue state on change
        />
      </p>
      <p className="trade-buttons">
        <button
          id="btn-request-balance"
          onClick={handleClick}
        >
          Check Balance
        </button>
      </p>
      <p hidden={isHidden}>This account has a balance of {balanceResult} {tokenSymbol}.</p> 
    </div>
  );
}

export default Balance;
