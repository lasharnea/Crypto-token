// Imports: tools used to identify accounts and store balances.
import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Iter "mo:base/Iter";

actor Token {

    // Token details and starting balances.
    // This account receives the full supply when the actor starts.
    let owner : Principal = Principal.fromText("z4cnb-gmdil-tnpmo-wxhkt-lub3u-fr424-fhy4i-jb5ty-sqmqe-skkgv-fae"); // The account that initially owns all tokens.
    let totalSupply : Nat = 1000000000;
    let symbol : Text = "DSHA";

    private stable var balanceEntries : [(Principal, Nat)] = []; // Stores balance entries for upgrade purposes. Private is used to restrict direct access and modification.

    // Stores each account's token balance.
    private var balances = HashMap.HashMap<Principal, Nat>(1, Principal.equal, Principal.hash); // Initialize the balance map with the owner having the full supply.
if (balances.size() < 1) {
            balances.put(owner, totalSupply); // this is here again incase someone downloads project and did not upgrade it  it will give them come DSHA tokens to start with. 
        };

    // Balance lookup: return how many tokens an account owns.
    public query func balanceOf(who : Principal) : async Nat {
        // Use zero when the account is not in the balance map.
        let balance : Nat = switch (balances.get(who)) {
            // Check if the account has a balance entry.
            case null 0; // Return zero if no balance is found.
            case (?result) result; // Return the found balance.
        };
        // Send the account's balance back to the caller.
        return balance;

    };
    public query func getSymbol() : async Text {
        // Return the token symbol.
        return symbol;
    };

    public shared (msg) func payOut() : async Text {
        if (balances.get(msg.caller) == null) {
            let amount = 10000;
            let result = await transfer(msg.caller, amount);
            return result;
        } else {
            return "Payout already claimed";
        };
    };

    public shared (msg) func transfer(to : Principal, amount : Nat) : async Text {
        let fromBalance = await balanceOf(msg.caller);
        if (fromBalance > amount) {
            let newFromBalance : Nat = fromBalance - amount; // Calculate the new balance after the transfer.
            balances.put(msg.caller, newFromBalance);

            let toBalance = await balanceOf(to);
            let newToBalance : Nat = toBalance + amount;
            balances.put(to, newToBalance);

            return "Success";
        } else {
            return "Insufficient Funds";
        }

    };
// adding this makes that it only has access to transfer method for payouts and its actual balance is checked before allowing the transfer for stored balances.
    system func preupgrade() {
        balanceEntries := Iter.toArray(balances.entries()); // Save all balance entries before upgrade.
    };

    system func postupgrade() {
        balances := HashMap.fromIter<Principal, Nat>(balanceEntries.val(), 1, Principal.equal, Principal.hash); // Restore all balance entries after upgrade.
        if (balances.size() < 1) {
            balances.put(owner, totalSupply); // Give the full token supply to the owner.
        };
    };

};
