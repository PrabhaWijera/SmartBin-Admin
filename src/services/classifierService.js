const token = localStorage.getItem("token");
import axios from "axios";

export async function classifyWaste(file) {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch("http://127.0.0.1:8000/api/classify", {
      method: "POST",
      headers: { "Authorization": `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    if (res.ok) {
      return {
        success: true,
        prediction: data.prediction,
        confidence: data.confidence,
        tips: data.recommendation?.tips || [],
        local_guidance: data.recommendation?.local_guidance || "N/A"
      };
    }
    return { success: false, error: data.detail || "Classification failed" };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function llmRecommend(prediction) {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/llm_recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": `Bearer ${token}`
      },
      body: `description=Predicted waste: ${prediction}`
    });
    const data = await res.json();
    if (res.ok) return { recommendation: Array.isArray(data.recommendation) ? data.recommendation : [data.recommendation] };
    return { recommendation: [] };
  } catch {
    return { recommendation: [] };
  }
}

 export const updateSubmissionClassification = async (data) => {
  /**
   * data: {
   *   submission_id: number,
   *   prediction: string,
   *   confidence: number,
   *   recommendation: string,
   *   urban_center: string
   * }
   */
  try {
    const res = await axios.put(`http://127.0.0.1:8000/api/classify-update`, data);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || err.message);
  }
};