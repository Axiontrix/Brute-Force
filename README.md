# Axiontrix/Brute-Force

## Brute-Force Authentication Simulation

A simple Proof of Concept (PoC) that simulates a brute-force attack on a 4-digit PIN authentication system. This project showcases the fundamental battle between offense (the attack) and defense (the defense) in cybersecurity.

---

### ⚠️ Warning
This project is for **educational purposes only** and should not be used on any system or computer you do not own. You are solely responsible for your actions.

---

### 🛡️ Technical Features & Skills Demonstrated
This project is built from the ground up, highlighting core DevSecOps principles and demonstrating proficiency in:

* **Threat Modeling:** Proactively identifying a common security threat (brute-force attacks) and designing a system to counter it.
* **Layered Defense:** Implementing a multi-layered defense strategy, including:
    * **Rate Limiting:** A basic protection that limits the number of login attempts.
    * **Adaptive Exponential Backoff:** The defense becomes progressively stronger and more unpredictable with each failed attempt, making a prolonged attack impractical.
    * **Integrated Monitoring & Reporting:** The system detects and reports brute-force attempts in real-time, simulating a real-world Security Information and Event Management (SIEM) system.

---

### 💡 The Evolution: From Attack to Adaptive Defense
This project began with a simple goal: to build a robust attack tool (`crackV1`). The real challenge emerged when I built the initial defense (`secureUnlockV1`) and realized it had a critical flaw: **A predictable defense is no defense at all.**

The attack could simply wait out the fixed delay. To defeat my own successful attack, I decided the defense had to be unpredictable and aggressive. Instead of searching for the right library or algorithm name, I simply implemented what made logical sense: a delay that would **increase after every failed attempt**, with a **random component** to prevent the attacker from calculating the precise moment they could resume. Only later did I discover that this spontaneous design is a highly effective security standard known as **Adaptive Exponential Backoff**.

This journey confirms the project's success: it is a practical demonstration of building a highly resilient security mechanism from the ground up.

---

### 📦 Setup and Testing

This project requires **Node.js** to run. There are no external `npm` dependencies.

#### **1. Clone the Repository**
Use `git` to download the project files.

```bash
git clone [https://github.com/Axiontrix/Brute-Force.git](https://github.com/Axiontrix/Brute-Force.git)
cd Brute-Force
```

#### **2. Run the Test Script**
The `test.js` file runs the *four main simulations* in sequence, demonstrating the progression from a vulnerable system to a resilient one.

You must pass a 4-digit PIN as the third command-line argument for the tests to run.

```bash
# Replace 7777 with any 4-digit PIN you want to test
node test.js 7777
```

### ⚠️ Important Note on Test 4:
Test 4 (`crackV3` vs. `secureUnlockV2`) is designed to have *unpredictable* and *aggressively increasing* block times. The execution duration of this final test will extend from *minutes, to hours, or even days* under simulated heavy attack conditions, which conclusively proves the effectiveness of the defense.

---

### 📱 My Development Environment
This entire project was developed on an *Android* phone using *Termux*. This was a personal challenge to demonstrate my resourcefulness and ability to build complex applications using limited resources and a non-traditional development environment.

---

### ♟️ The Ultimate Challenge for Experts
If you are an expert in brute-force attacks and JavaScript, I challenge you to create your own `crack` function that can successfully break my `secureUnlockV2` function without triggering the security alarm. Submit a pull request with your solution and a clear explanation of your approach.

