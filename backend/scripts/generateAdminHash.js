
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter your admin password: ", async (password) => {
  try {
    if (password.length < 12) {
      console.log("Use a password with at least 12 characters.");
      return;
    }

    const hash = await bcrypt.hash(password, 12);

    console.log("\nYour admin password hash:\n");
    console.log(hash);

    console.log(
      "\nCopy this hash into your backend .env file."
    );
  } catch (error) {
    console.error("Hash generation failed:", error.message);
  } finally {
    rl.close();
  }
});
