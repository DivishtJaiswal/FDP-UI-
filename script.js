const API_URL = "https://fdp-day-3.onrender.com/predict/";

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const fileName = document.getElementById("fileName");
const predictButton = document.getElementById("predictButton");

const loading = document.getElementById("loading");
const result = document.getElementById("result");
const prediction = document.getElementById("prediction");
const confidence = document.getElementById("confidence");
const errorBox = document.getElementById("error");

let selectedFile = null;

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) {
    selectedFile = null;
    predictButton.disabled = true;
    return;
  }

  if (!file.type.startsWith("image/")) {
    showError("Please select a PNG, JPG, or JPEG image.");
    selectedFile = null;
    predictButton.disabled = true;
    return;
  }

  selectedFile = file;
  fileName.textContent = file.name;
  predictButton.disabled = false;

  const reader = new FileReader();

  reader.onload = (event) => {
    preview.src = event.target.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);

  result.classList.add("hidden");
  errorBox.classList.add("hidden");
});

predictButton.addEventListener("click", async () => {
  if (!selectedFile) {
    showError("Please select an image first.");
    return;
  }

  const formData = new FormData();

  // Must match FastAPI: predict(file: UploadFile = File(...))
  formData.append("file", selectedFile);

  predictButton.disabled = true;
  loading.classList.remove("hidden");
  result.classList.add("hidden");
  errorBox.classList.add("hidden");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `API returned HTTP ${response.status}`);
    }

    if (data.error) {
      throw new Error(data.error);
    }

    prediction.textContent = data.prediction;
    confidence.textContent = `${(data.confidence * 100).toFixed(2)}%`;

    result.classList.remove("hidden");
  } catch (error) {
    console.error(error);
    showError(
      `Prediction failed: ${error.message}. ` +
      "If Render is waking up, wait a few seconds and try again."
    );
  } finally {
    loading.classList.add("hidden");
    predictButton.disabled = false;
  }
});

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}
