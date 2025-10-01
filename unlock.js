/**
 * =>:[: unlock :]:<=
 * 
 * this file contain's a basic unlock function
 * with no security implemented making it
 * vunarable to :[: brute force attack :]:
 */

// get pin from process.env
const pin = process.env.PIN;

// unlock function
function unlock(input){
	// check if input is directly equal to pin
   if(input === pin) {
   	// if true return unlocked
   	  return "unlocked";
   } else {
   	// else (false) return incorrect pin!
   	  return "incorrect pin!";
   }
}

// export the unlock function as an module
module.exports = unlock;