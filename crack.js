/**
 * =>:[: crack :]:<=
 * 
 * this file contain's a basic hello world
 * 4-pin crack function with two parameter
 * callback: the function you want to crack &
 * expectedOutput: the output you're expecting
 * from the callback function.
 */

// crack function
function crack(callback, expectedOutput){
  // Set to hold tried 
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
  // attempt variable to hold attempts
  let attempt = 0;
  // log start message
  console.log("cracking using V1..");
  // using while loop & condition if output is not strictly equal to expectedOutput
  while(output !== expectedOutput) {
  	// generate random number from 0 - 9 and store them in gen1 - gen4 variables
  	const gen1 = Math.floor(Math.random() * 10);
  	const gen2 = Math.floor(Math.random() * 10);
  	const gen3 = Math.floor(Math.random() * 10);
  	const gen4 = Math.floor(Math.random() * 10);
  	// store all 4 generated numbers as pin in gen variable
  	const gen = `${gen1}${gen2}${gen3}${gen4}`;
  	// if tried doesn't has this pin (gen)
  	 if(!tried.has(gen)){
  	 	// store gen in cracked variable
  	 	cracked = gen;
  	 	// store callback output in output variable
  	 	output = callback(gen);
  	 	// increase attempt by 1
  	 	attempt++;
  	 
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
  // log attempted times
  console.log("attempted: ", attempt, " times");
  // log time taken
  console.log("time taken: ", timeTaken);
  
  
}

// export crack as an module
module.exports = crack;