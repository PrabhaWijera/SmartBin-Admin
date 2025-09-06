import { useEffect, useState } from "react";
import { getSubmissions, getReports, sendEmailtoUser } from "../../services/dashboardService";
import { updateSubmissionClassification } from "../../services/classifierService";
import Chart from "chart.js/auto";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

export default function Dashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubs, setFilteredSubs] = useState([]);
  const [monthlyChart, setMonthlyChart] = useState(null);
  const [reports, setReports] = useState({ monthly: [], yearly: [] });
  const [loadingEmails, setLoadingEmails] = useState({}); // track loading per user

  // Filters
  const [wasteType, setWasteType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Urban center coordinates
  const cityCoordinates = {
    colombo: { lat: 6.9271, lng: 79.8612 },
    kandy: { lat: 7.2906, lng: 80.6337 },
    galle: { lat: 6.0535, lng: 80.2210 },
    jaffna: { lat: 9.6615, lng: 80.0255 },
    gampaha: { lat: 7.0840, lng: 79.9990 },
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [submissions, wasteType, startDate, endDate]);

  const loadData = async () => {
    const subData = await getSubmissions();
    setSubmissions(subData || []);
    const r = await getReports();
    setReports(r);
    drawMonthlyChart(r);
  };

  const drawMonthlyChart = (r) => {
    const monthLabels = [...new Set(r.monthly.map((rr) => rr.month))];
    const wasteTypes = [...new Set(r.monthly.map((rr) => rr.waste_type))];

    if (monthlyChart) monthlyChart.destroy();
    const ctx1 = document.getElementById("monthlyChart");
    setMonthlyChart(
      new Chart(ctx1, {
        type: "bar",
        data: {
          labels: monthLabels,
          datasets: wasteTypes.map((type) => ({
            label: type,
            data: monthLabels.map((m) => {
              const entry = r.monthly.find(
                (rr) => rr.month === m && rr.waste_type === type
              );
              return entry ? entry.total : 0;
            }),
            backgroundColor: `rgba(${Math.floor(Math.random() * 255)},${Math.floor(
              Math.random() * 255
            )},${Math.floor(Math.random() * 255)},0.6)`,
          })),
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: "top" },
            title: { display: true, text: "Monthly Waste Impact" },
          },
        },
      })
    );
  };

  const applyFilters = () => {
    let data = [...submissions];
    if (wasteType) data = data.filter((s) => s.waste_type === wasteType);
    if (startDate) data = data.filter((s) => new Date(s.created_at) >= new Date(startDate));
    if (endDate) data = data.filter((s) => new Date(s.created_at) <= new Date(endDate));
    setFilteredSubs(data);
    setCurrentPage(1);
  };

  const paginatedSubs = filteredSubs.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const getUrbanCenterCounts = (subs) => {
    const grouped = {};
    subs.forEach((s) => {
      const city = s.urban_center?.toLowerCase().trim();
      if (!city || !cityCoordinates[city]) return;
      grouped[city] = (grouped[city] || 0) + 1;
    });
    return Object.entries(grouped).map(([city, count]) => ({
      city,
      count,
      lat: cityCoordinates[city].lat,
      lng: cityCoordinates[city].lng,
    }));
  };

  const downloadBaleCSV = () => {
    if (!reports.monthly.length) return;
    const csv = Papa.unparse(reports.monthly);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "bale_report.csv");
  };

  const downloadBalePDF = () => {
    if (!reports.monthly.length) return;
    const doc = new jsPDF();
    doc.text("Bale Report", 14, 10);
    doc.autoTable({
      head: [["Month", "Waste Type", "Total"]],
      body: reports.monthly.map((r) => [r.month, r.waste_type, r.total]),
    });
    doc.save("bale_report.pdf");
  };

  const downloadUserSubmission = (user) => {
    const csv = Papa.unparse([user]);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `submission_user_${user.id}.csv`);
  };

  const sendEmailToUserHandler = async (user) => {
    try {
      setLoadingEmails((prev) => ({ ...prev, [user.id]: true }));

      const data = await sendEmailtoUser(user);

      if (data.status === "success") {
        alert("✅ Email sent successfully!");
      } else {
        alert("❌ Failed to send email: " + (data.message || "Unknown error"));
      }
    } catch (err) {
      alert("❌ Error: " + (err.message || "Unknown error"));
    } finally {
      setLoadingEmails((prev) => ({ ...prev, [user.id]: false }));
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-success mb-4">🌿 Admin Dashboard</h2>

      {/* Filters Section */}
      <div className="card shadow-sm mb-4 p-3">
        <h5 className="card-title mb-3">Filters</h5>
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label className="form-label">Waste Type</label>
            <select
              className="form-select"
              value={wasteType}
              onChange={(e) => setWasteType(e.target.value)}
            >
              <option value="">All</option>
              {[...new Set(submissions.map((s) => s.waste_type))].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Reports Section */}
      {/* <div className="card shadow-sm mb-4 p-3">
        <h5 className="card-title mb-3">Reports</h5>
        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-success" onClick={downloadBaleCSV}>
            Download Bale Report (CSV)
          </button>
          <button className="btn btn-danger" onClick={downloadBalePDF}>
            Download Bale Report (PDF)
          </button>
        </div>
      </div> */}

      {/* Submissions Table */}
      <div className="card shadow-sm mb-4 p-3">
        <h5 className="card-title mb-3">Normal User Submissions</h5>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-success">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Waste Type</th>
                <th>Processed</th>
                <th>Created</th>
                <th>Download</th>
                <th>Send Email</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSubs.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name || "-"}</td>
                  <td>{s.email || "-"}</td>
                  <td>{s.phone || "-"}</td>
                  <td>{s.location || "-"}</td>
                  <td>{s.waste_type || "-"}</td>
                  <td>
                    {!s.processed ? (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={async () => {
                          setSubmissions((prev) =>
                            prev.map((sub) =>
                              sub.id === s.id ? { ...sub, processed: true } : sub
                            )
                          );

                          try {
                            await updateSubmissionClassification({
                              submission_id: s.id,
                              prediction: "UNKNOWN",
                              confidence: 0,
                              recommendation: "",
                              urban_center: s.urban_center || "UNKNOWN",
                            });
                          } catch (err) {
                            alert("Failed to mark as processed: " + err.message);
                            setSubmissions((prev) =>
                              prev.map((sub) =>
                                sub.id === s.id ? { ...sub, processed: false } : sub
                              )
                            );
                          }
                        }}
                      >
                        Mark as Processed
                      </button>
                    ) : (
                      <span className="text-success">Yes</span>
                    )}
                  </td>
                  <td>{new Date(s.created_at).toLocaleString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => downloadUserSubmission(s)}
                    >
                      Download
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => sendEmailToUserHandler(s)} // <-- fixed variable
                      disabled={loadingEmails[s.id]}
                    >
                      {loadingEmails[s.id] ? "Sending..." : "Send Email"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {Math.ceil(filteredSubs.length / rowsPerPage) || 1}
          </span>
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={currentPage * rowsPerPage >= filteredSubs.length}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {/* Analytics & Urban Center Map */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm p-3">
            <h5 className="card-title mb-3">Urban Center Submissions</h5>
            <MapContainer
              center={[7.8731, 80.7718]}
              zoom={7}
              style={{ height: "400px", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              {getUrbanCenterCounts(submissions).map((cityData, i) => (
                <CircleMarker
                  key={i}
                  center={[cityData.lat, cityData.lng]}
                  radius={Math.max(Math.sqrt(cityData.count) * 8, 10)}
                  pathOptions={{
                    color:
                      cityData.count > 5
                        ? "red"
                        : cityData.count > 2
                        ? "orange"
                        : "green",
                    fillOpacity: 0.6,
                  }}
                >
                  <Popup>
                    <b>{cityData.city}</b> <br />
                    Submissions: {cityData.count}
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm p-3">
            <h5 className="card-title mb-3">Monthly Waste Impact</h5>
            <canvas id="monthlyChart"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
}
