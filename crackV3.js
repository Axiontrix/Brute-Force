/**
 * =>:[: crackV3 :]:<=
 * 
 * crack version 3
 * 
 * an improved version of the crackV2 function
 * 
 * this file contain's an improved version of crackV2.
 * with new features, accepting an
 * additional parameters called blockOutput &
 * waitTime which allows the creakV3 function
 * to behave similar to real world cracker.
 * blockOutput:
 * this parameter accept an expected block
 * output message.
 * waitTime:
 * this parameter accept an time to wait in
 * milliseconds after detecting blocked
 * output from the callback function.
 * 
 * Improvements:
 * intelligent brute force attack as it detect
 * blocked attempts & wait for some time
 * interval (waitTime parameter) then try again.
 * 
 * it reduces chances of triggering security
 * alarm in the callback function.
 */

// crackV3 improved crackV2 function
function crackV3(callback, expectedOutput, rejectedOutput, blockOutput, waitTime){
  // Set to hold tried pin
  const tried = new Set();
  // startTime variable to hold start time
  const startTime = new Date().getTime();
  // end variable to hold end time
  let end = null;
  // timeTaken variable to hold time taken
  let timeTaken = null;
  // output variable to hold output
  let output = null;
  // cracked variable to hold cracked pin
  let cracked = null;
  // attempt variables to hold attempt
  let attempt = 0;
  let attempt2 = 0;
  // isBlocked variables to track block state
  let isBlocked = false;
  // unblock function to resume brute force
  const unblock = (time) => {
  // timeout function
  	const timeout = setTimeout(() => {
  	   // set isBlocked to false
  	   isBlocked = false;
  	   // run the start function
  	   start();
  	   // clearTimeout performance
  	   clearTimeout(timeout);
  	}, time);
  }
  // log start message
  console.log("cracking using V3...");
  // initially run the start function
  start();
  // start function
  function start() {
  // using while loop & condition if output is not strictly equal to expectedOutput & check if isBlocked is false
  while(output !== expectedOutput && !isBlocked) {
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
  	 	  // increase both attempts by 1
  	 		attempt++;
  	 		attempt2++;
  	 	}
  	 	// if output is strictly equal to blockOutput
  	 	else if(output === blockOutput){
  	 		// set isBlocked to true
  	 		isBlocked = true;
  	 		// increase total attempt by 1
  	 		attempt2++;
  	 		// call unblock function with waitTime
  	 		unblock(waitTime);
  	 		
  	 	}
  	 // if output is strictly equal expectedOutput	
  	 // meaning pin is found
  	 } else if(output === expectedOutput){
  	   // store end time in end variable
  	 	end = new Date().getTime();
  	   // calculate time taken and store it in timeTaken variable
      timeTaken = end - startTime;
      console.log("cracked :", cracked);
        // log total attempted times
      console.log("Total attempts: ", attempt2, " times");
      // log accurate attempted times
      console.log("accurate attempts", attempt, "times");
      // log time taken
      console.log("time taken: ", timeTaken);
      // break the while loop
      break;
  	 }
  	 
  	 else {
  	 // else skip loop
  	 	continue
  	  }
  
    } // closing bracket for while loop
  } // closing bracket for start function
  
} // closing bracket for crackV3 function

// export crackV3 as an module
module.exports = crackV3;