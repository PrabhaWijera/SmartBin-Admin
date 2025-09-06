export default function Limitations() {
  return (
    <div className="container py-5">
      <div className="card shadow-lg p-4 rounded-4">
        <h2 className="text-danger fw-bold mb-4">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> System Limitations
        </h2>
        <p>
          While <strong>SMART BIN</strong> is designed to improve waste
          classification and reporting, there are some limitations you should
          know about:
        </p>

        <h4 className="text-danger mt-4">⚠️ Current Limitations</h4>
        <ul className="list-group mb-4">
          <li className="list-group-item">
            Image classification accuracy depends on lighting and image clarity.
          </li>
          <li className="list-group-item">
            AI recommendations are general and may not fit every local context.
          </li>
          <li className="list-group-item">
            Some waste categories (e.g., mixed or damaged materials) may not be
            classified correctly.
          </li>
          <li className="list-group-item">
            Data is limited to submissions uploaded through this system only.
          </li>
        </ul>

        <h4 className="text-danger mt-4">🔮 Future Improvements</h4>
        <ul className="list-group">
          <li className="list-group-item">Expand dataset to improve classification accuracy.</li>
          <li className="list-group-item">Integrate with real-time municipal waste collection data.</li>
          <li className="list-group-item">Provide multilingual support for all Sri Lankan communities.</li>
        </ul>
      </div>
    </div>
  );
}
