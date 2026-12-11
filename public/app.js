
function generateVideo() {
  const prompt = document.getElementById("prompt");
  const result = document.getElementById("result");

  if (!prompt || !result) return;

  const text = prompt.value.trim();

  if (!text) {
    result.textContent = "Please enter your video idea.";
    return;
  }

  result.textContent =
    "Your prompt has been received: " + text +
    ". AI Engine connection is coming soon.";
}
