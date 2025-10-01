/**
 * =>:[: secureUnlock :]:<=
 * 
 * this file contain's an advance unlock
 * function or improved unlock function
 * with security implemented ( rate limiter )
 *  making it resistance to :[: brute force attack :]:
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

// secureUnlock function
function secureUnlock(input){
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
	// if blocked & checkTime & checkTime is less than MaxTime
	if(Blocked && checkTime && checkTime < MaxTime){
		// return from function to prevent the rest code from running
		return
	} 
	// if checkTime greater than MaxTime
    // meaning rate limiting time is completed
	else if(checkTime > MaxTime) {
		// unblock 
		Blocked = false;
		// reset BlockTime
		BlockTime = null;
		// reset Tried
		Tried = 0;
        // return from function to prevent the rest code from running
		return
	}
    // the main logic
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

// export the secureUnlock function as an module
module.exports = secureUnlock;