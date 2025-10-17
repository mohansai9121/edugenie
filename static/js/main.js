async function generateContent() {
  const titleInput = document.getElementById("courseTitle");
  const resultDiv = document.getElementById("result");
  const errorDiv = document.getElementById("error");
  const loadingDiv = document.getElementById("loading");
  const copyButton = document.getElementById("copyButton");

  const courseTitle = titleInput.value.trim();

  if (!courseTitle) {
    errorDiv.textContent = "Please enter a course title.";
    return;
  }

  resultDiv.textContent = "";
  errorDiv.textContent = "";
  loadingDiv.style.display = "block";
  copyButton.style.display = "none";

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ courseTitle }),
    });

    const data = await response.json();
    loadingDiv.style.display = "none";

    if (response.ok) {
      resultDiv.textContent = data.generatedContent;
      copyButton.style.display = "inline-block"; // Show copy button
    } else {
      errorDiv.textContent = data.error || "Something went wrong.";
    }
  } catch (err) {
    loadingDiv.style.display = "none";
    errorDiv.textContent = "Error: " + err.message;
  }
}

function copyToClipboard() {
  const resultDiv = document.getElementById("result");
  const text = resultDiv.textContent;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("Content copied to clipboard!");
    })
    .catch((err) => {
      alert("Failed to copy content: " + err);
    });
}
