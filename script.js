// Basic demo dictionary (common weak passwords)
const dictionary = [
  "password", "123456", "admin", "qwerty", "letmein",
  "welcome", "abc123", "monkey", "dragon", "iloveyou"
];

// MD5 hashing using a lightweight JS library
async function md5(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('MD5', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function crackHash() {
  const inputHash = document.getElementById("hashInput").value.trim().toLowerCase();
  const result = document.getElementById("result");

  if (!inputHash) {
    result.textContent = "⚠️ Please enter a hash first.";
    result.style.color = "yellow";
    return;
  }

  result.textContent = "🕵️ Attempting to crack...";
  result.style.color = "white";

  for (let i = 0; i < dictionary.length; i++) {
    const word = dictionary[i];
    const wordHash = await md5(word);

    if (wordHash === inputHash) {
      result.textContent = `✅ Hash cracked! Plaintext: "${word}"`;
      result.style.color = "lightgreen";
      return;
    }
  }

  result.textContent = "❌ No match found in dictionary.";
  result.style.color = "red";
}
