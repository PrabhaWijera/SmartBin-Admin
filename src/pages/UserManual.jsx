export default function UserManual() {
  return (
    <div className="container py-5">
      <div className="card shadow-lg p-4 rounded-4">
        <h2 className="text-success fw-bold mb-4">
          <i className="bi bi-journal-bookmark-fill me-2"></i> User Manual
        </h2>
        <p>
          Welcome to <strong>SMART BIN</strong>. This system helps citizens
          and administrators manage waste more effectively across Sri Lanka.
        </p>

        <h4 className="text-success mt-4">📌 Steps to Use</h4>
        <ol className="list-group list-group-numbered mb-4">
          <li className="list-group-item">Login with your credentials.</li>
          <li className="list-group-item">Go to the Dashboard to view submissions and reports.</li>
          <li className="list-group-item">Use the Waste Classifier to upload images and get AI predictions.</li>
          <li className="list-group-item">Download monthly or yearly CSV reports.</li>
        </ol>

        <h4 className="text-success mt-4">💡 Tips</h4>
        <ul className="list-group mb-4">
          <li className="list-group-item">Upload clear waste images for better classification accuracy.</li>
          <li className="list-group-item">Use filters to analyze data over specific time periods.</li>
          <li className="list-group-item">Always logout when done for security.</li>
        </ul>
      </div>
    </div>
  );
}
