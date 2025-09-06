import { useState } from "react";
import { classifyWaste, llmRecommend } from "../../services/classifierService";

export default function Classifier() {
  const [file, setFile] = useState(null);
  const [urbanCenter, setUrbanCenter] = useState("");
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !urbanCenter) return;

    setPreview(URL.createObjectURL(file));
    setResult({ loading: true });

    const classifyRes = await classifyWaste(file);
    if (!classifyRes.success) {
      setResult({ error: classifyRes.error });
      return;
    }

    const llmRes = await llmRecommend(classifyRes.prediction);
    setResult({
      prediction: classifyRes.prediction,
      confidence: classifyRes.confidence,
      tips: classifyRes.tips,
      local: classifyRes.local_guidance,
      llm: llmRes.recommendation || []
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-success">Waste Classifier + AI Recommendation</h2>

      <form className="card p-3 shadow my-3" onSubmit={handleSubmit}>
        <input type="file" className="form-control mb-2" onChange={(e) => setFile(e.target.files[0])} required />
        <select className="form-select mb-2" onChange={(e) => setUrbanCenter(e.target.value)} required>
          <option value="">Select nearest urban center</option>
          <option value="colombo">Colombo</option>
          <option value="kandy">Kandy</option>
          <option value="galle">Galle</option>
          <option value="jaffna">Jaffna</option>
        </select>
        <button className="btn btn-success">Classify & Get Recommendation</button>
      </form>

      {preview && <img src={preview} alt="preview" className="img-fluid rounded shadow mb-3" />}

      {result && (
        <div className="card p-3 shadow">
          {result.loading && <p>Processing...</p>}
          {result.error && <p className="text-danger">{result.error}</p>}
          {result.prediction && (
            <>
              <h5>Prediction: {result.prediction}</h5>
              <p><b>Confidence:</b> {(result.confidence * 100).toFixed(2)}%</p>
              <h6>Rule-based Tips</h6>
              <ul>{result.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
              <p><b>Local Guidance:</b> {result.local}</p>
              <h6>LLM Recommendation</h6>
              <ul>{result.llm.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
