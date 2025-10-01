/**
 * =>:[: secureUnlockV2 :]:<=
 * 
 * secureUnlock version 2
 * 
 * this file contain's an advance and improved
 * version of secureUnlock with security 
 * patch and upgrade making it more robust
 * rate limiter to tackle :[: brute force attack :]:
 * 
 * Improvement:
 * brute force detection and report.
 * auto increase block time.
 */

// get pin from process.env
const pin = process.env.PIN;

// max try is set to 5
const MaxTry = 5;
// max wait time is set to 5 seconds
/* remember the longer the better and the more
resistance to brute force attack */
const MaxTime = 5 * 1000;
// tried counter
let Tried = 0;
// variable to hold time of block
let BlockTime = null;
// variable to check if blocked
let Blocked = false;
// an variable that makes brute force less effective
let nightmareTime = MaxTime;
// brute force check counter
let bruteForceCheck = 0;
// brute force max try before flagged
const bruteForceDetectionTry = 2;
// basic report function
const reportBruteForceDetection = (msg) => {
	// log msg (message)
	console.log(msg);
}

// secureUnlockV2 function
function secureUnlockV2(input){
   // variable to hold current time
	let checkTime = null;
   // first check if Tried is greater or equal to MaxTry & make sure it's currently not in blocked state
	if(Tried >= MaxTry && !Blocked){
	    // set BlockTime with current time
		BlockTime = new Date().getTime();
	    // set blocked state to true
		Blocked = true;
	}
	// if blocked
	if(Blocked){
    // set checkTime to current time minus BlockTime
	  checkTime = new Date().getTime() - BlockTime;
	}
    // if blocked & checkTime & checkTime is less than nightmareTime
    // meaning after being blocked it's still receiving retry
	if(Blocked && checkTime && checkTime < nightmareTime){
	 // increase bruteForceCheck by 1
	  bruteForceCheck++;
	 // if bruteForceCheck is greater or equal to bruteForceDetectionTry
	  if(bruteForceCheck >= bruteForceDetectionTry) {
	  	// create message variable with custom message
	  	let message = "brute force detected! on secureUnlockV2!";
	  	// trigger the report function with message
	  	reportBruteForceDetection(message);
	  }
	  // return from function to prevent the rest code from running (the main logic)
		return
	}
	// if checkTime is greater than nightmareTime
    // meaning rate limiting time is completed
	else if(checkTime > nightmareTime) {
      /* multiply nightmareTime by random 
      number between 2 to 5.
      making it predictable like:
      nightmareTime = nightmareTime * 2; 
      make the brute force detection system less effective.
      it's more robust like this as it makes
      the smart brute force mechine looks 
      dumb by guessing how long would the next
      block time take? one mistake then it
      fall for the honey pot trap which
      trigger the brute force detection
      system at the same time making the
      block time become longer and longer
      on each blocked state.
      */
		nightmareTime = nightmareTime * (Math.floor(Math.random() * 3) + 2);
	   // unblock to prevent permanent lockdown
		Blocked = false;
	   // reset BlockTime
		BlockTime = null;
	   // reset Tried
		Tried = 0;
       // return from function to prevent the core code from running 
		return
	}
	// core logic
    // check if input is directly equal to pin
	if(input === pin) {
   // if true return unlocked
   	  return "unlocked";
   } else {
   	 // else (false) increase Tried by 1
   	  Tried++;
   	 // then return incorrect pin
   	  return "incorrect pin!";
   }
}

// export the secureUnlockV2 function as an module
module.exports = secureUnlockV2;