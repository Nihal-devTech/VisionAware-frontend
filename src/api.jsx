const API_BASE = "https://tn4fpgfv-8000.inc1.devtunnels.ms"; // FastAPI backend

// 🔹 Helper function for error-safe fetch
async function safeFetch(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Fetch failed:", err);
    return { error: true, message: err.message };
  }
}

// 🔹 Summarization
export async function summarizeText(text) {
  return safeFetch(`${API_BASE}/summarize`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
}

// 🔹 Image-to-Text
export async function imageToText(file) {
  const formData = new FormData();
  formData.append("file", file);

  return safeFetch(`${API_BASE}/image-to-text`, {
    method: "POST",
    body: formData,
  });
}

// 🔹 Visual Question Answering
export async function vqa(file, question) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("question", question);

  return safeFetch(`${API_BASE}/vqa`, {
    method: "POST",
    body: formData,
  });
}

// 🔹 Object Detection (returns detections + spoken_text summary)
export async function detectObjects(file) {
  const formData = new FormData();
  formData.append("file", file);

  return safeFetch(`${API_BASE}/object-detection-tts`, {
    method: "POST",
    body: formData,
  });
}

export async function productByBarcode(barcode) {
  return safeFetch(`${API_BASE}/products/${barcode}`, {
    method: "GET",
  });
}