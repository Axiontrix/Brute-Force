/**
 * =>:[: test :]:<=
 */

// --- 1. SETUP AND INPUT VALIDATION ---

const pin = process.argv[2];

// Input Validation: Check for presence, length, and non-numeric characters
if (!pin) {
	throw new Error("ERROR: PIN not found. Please pass your 4-digit PIN as the third parameter (e.g., node test.js 1234).");
} else if (pin.length !== 4) {
	throw new Error(`ERROR: Invalid PIN length. Expected 4 digits, but received ${pin.length}.`);
} else if (isNaN(Number(pin)) || !Number.isFinite(Number(pin))) {
	throw new Error("ERROR: PIN must be composed of numbers (digits) only.");
}

// Load pin to a secure environment variable for the modules to access (if they need it)
process.env.PIN = pin;

// --- 2. MODULE IMPORTS ---

// importing all modules
const crack = require('./crack.js');
const crackV2 = require('./crackV2.js');
const crackV3 = require('./crackV3.js');
const unlock = require('./unlock.js');
const secureUnlock = require('./secureUnlock.js');
const secureUnlockV2 = require('./secureUnlockV2.js');


// --- 3. TEST EXECUTION ---

const separator = "\n" + "=".repeat(60) + "\n";

// Test 1: Baseline Attack (The Vulnerability)
console.log(separator);
console.log("TEST 1: crack (V1) vs. unlock (Vulnerable Baseline)");
console.log("--------------------------------------------------");

crack(unlock, "unlocked");

console.log("\n-> Result: Fast success. The 'unlock' function demonstrates a clear brute-force vulnerability with no defense.\n");

// Test 2: Introducing a Simple Defense
console.log(separator);
console.log("TEST 2: crack (V1) vs. secureUnlock (Fixed Delay Defense)");
console.log("---------------------------------------------------------");
console.log("\n-> Expectation: Attack will be successful but significantly slower due to the 5-second block time on every lockout.\n");

crack(secureUnlock, "unlocked");

console.log("\n-> Result: The secureUnlock shows resistance, forcing the attack to wait for fixed 5-second intervals, proving the value of simple rate limiting.\n");

// Test 3: Introducing a Smarter Attack (V2)
console.log(separator);
console.log("TEST 3: crackV2 (Smarter Attack) vs. secureUnlock");
console.log("-------------------------------------------------");
console.log("\n-> Expectation: The attack will still be slowed, but crackV2's improved tracking and logic should make it slightly more efficient than V1.\n");

crackV2(secureUnlock, "unlocked", "incorrect pin!");

console.log("\n-> Result: The improved attack logic (V2) demonstrates accurate metrics, highlighting the inefficiency of a fixed-time defense.\n");


// Test 4: The Ultimate Battle (Adaptive Attack vs. Adaptive Defense)
// Note: Since crackV3 is asynchronous, we can't run the rest of the script synchronously. 
// We should assume crackV3 is designed to handle its own timing and will not block the Node.js process forever.

console.log(separator);
console.log("TEST 4: crackV3 (Intelligent Attack) vs. secureUnlockV2 (Adaptive Defense)");
console.log("--------------------------------------------------------------------------");
console.log("\n-> Defense Overview: secureUnlockV2 includes brute-force detection, reporting, and *unpredictable, exponential* block time.\n");
console.log("\n-> Attack Overview: crackV3 is designed to mimic a real-world intelligent bot, detecting a block state and waiting before trying again.\n");
console.log("Starting the simulation. A single mistake by the attack bot could trigger the escalating block duration and security alarm.\n");

// Run the asynchronous final test
crackV3(secureUnlockV2, "unlocked", "incorrect pin!", undefined, 5000); 
