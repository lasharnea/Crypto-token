// Imports: React, the token canister, and principal conversion.
import React from "react";
import { token } from "../../../declarations/token";
import { Principal } from "@dfinity/principal";

function Transfer() {
  
// State: store the transfer details, button status, and feedback.
const [recipientId, setId] = React.useState(""); // Store the recipient's principal ID.
const [amount, setAmount] = React.useState(""); // Store the amount to transfer.
const [isDisabled, setDisabled] = React.useState(false); // Control whether the button can be clicked.
const [feedback, setFeedback] = React.useState(""); // Store the canister's response.
const [isHidden, setHidden] = React.useState(true); // Hide feedback until a response arrives.

  // Transfer: send the entered amount to the recipient.
  async function handleClick() {
    setHidden(true); // Hide any previous feedback.
    setDisabled(true); // Disable the button while the transfer is running.
    const recipient =Principal.fromText(recipientId); // Convert the recipient ID into a principal.
    const amountToTransfer = Number(amount); // Convert the entered amount into a number.
  const result = await token.transfer(recipient, amountToTransfer); // Ask the canister to transfer the tokens.
    setFeedback(result); // Store the canister's response.
    setHidden(false); // Show the response.
    setDisabled(false); // Allow another transfer.
  }

  // Display: collect transfer details and show feedback.
  return (
    <div className="window white">
      <div className="transfer">
        {/* Recipient: enter the account receiving the tokens. */}
        <fieldset>
          <legend>To Account:</legend>
          <ul>
            <li>
              <input
                type="text"
                id="transfer-to-id"
                value={recipientId}
                onChange={(e) => setId(e.target.value)}
              />
            </li>
          </ul>
        </fieldset>
        {/* Amount: enter how many tokens to send. */}
        <fieldset>
          <legend>Amount:</legend>
          <ul>
            <li>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </li>
          </ul>
        </fieldset>
        {/* Transfer button and response. */}
        <p className="trade-buttons">
          <button id="btn-transfer" onClick={handleClick}
          disabled={isDisabled} >
            Transfer
          </button>
        </p>
        <p hidden={isHidden}>{feedback}</p>
      </div>
    </div>
  );
}

export default Transfer;
