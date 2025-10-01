/**
 * =>:[: crackV2 :]:<=
 * 
 * crack version 2
 * 
 * an improved version of the crack function
 * 
 * this file contain's an improved version of crack.
 * with new feature & bug fix, accepting an
 * additional parameter called rejectedOutput
 * which allows the creakV2 function to detect
 * if the callback output is rejected ( incorrect pin).
 * and a bug fix of the [: Set :] it wasn't
 * used in the crack function which will make
 * the crack function try same pin multiple times.
 * 
 * Improvements:
 * crack faster as it doesn't try same pin multiple times.
 * accurate attempts as it now usess rejectedOutput to know how many attempts actually hit the callback function.
 * it also log total attempts.
 */

// crackV2 improved crack function
function crackV2(callback, expectedOutput, rejectedOutput){
  // Set to hold tried pin
  const tried = new Set();
  // start variable to hold start time
  const start = new Date().getTime();
  // end variable to hold end time
  let end = null;
  // timeTaken variable to hold time taken
  let timeTaken = null;
  // output variable to hold output
  let output = null;
  // cracked variable to hold cracked pin
  let cracked = null;
  // attempt variables to hold attempts
  let attempt = 0;
  let attempt2 = 0;
  // log start message
  console.log("cracking using V2...");
  // using while loop & condition if output is not strictly equal to expectedOutput
  while(output !== expectedOutput) {
  	// generate random number from 0 - 9 and store them in gen1 - gen4 variables
  	const gen1 = Math.floor(Math.random() * 10);
  	const gen2 = Math.floor(Math.random() * 10);
  	const gen3 = Math.floor(Math.random() * 10);
  	const gen4 = Math.floor(Math.random() * 10);
  	// store all 4 generated numbers as pin in gen variable
  	const gen = `${gen1}${gen2}${gen3}${gen4}`;
  	// if haven't tried this pin (gen) before
  	 if(!tried.has(gen)){
  	    // store gen in cracked variable
  	 	cracked = gen;
  	 	// store callback output in output variable
  	 	output = callback(gen);
  	 	// if output is strictly equal to rejectedOutput
  	 	if(output === rejectedOutput) {
  	 		// add the pin (gen) to tried (Set)
  	 		tried.add(gen);
  	 		// increase accurate attempt by 1
  	 		attempt++;
  	 	}
  	 	  	 	
  	 	// increase total attempt by 1
  	 	attempt2++;
  	 
  	 } else {
  	 	 // else skip loop
  	 	continue
  	 }
  
  }
  // if loop has end meaning it found the pin
  // store end time in end variable
  end = new Date().getTime();
  // calculate time taken and store it in timeTaken variable
  timeTaken = end - start;
  // log cracked & pin
  console.log("cracked :", cracked);
  // log total attempted times
  console.log("Total attempts: ", attempt2, " times");
  // log accurate attempted times
  console.log("accurate attempts", attempt, "times");
  // log time taken
  console.log("time taken: ", timeTaken);
  
}

// export crackV2 as an module
module.exports = crackV2;