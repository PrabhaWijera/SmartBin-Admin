const token = localStorage.getItem("token");
const headers = { "Authorization": `Bearer ${token}` };

export async function getSubmissions() {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/admin/normal_submissions", { headers });
    const data = await res.json();
    return data.submissions || [];
  } catch {
    return [];
  }
}

export async function getReports() {
  try {
    const mRes = await fetch("http://127.0.0.1:8000/api/admin/waste_report/monthly", { headers });
    const monthly = await mRes.json();

    
    return { monthly: monthly.monthly_report || []  };
  } catch {
    return { monthly: [] };
  }
}
export async function getRiskZones() {
  const submissions = await getSubmissions();
  if (!submissions.length) return [];

  const grouped = {};
  submissions.forEach((s) => {
    if (!s.location) return;
    grouped[s.location] = (grouped[s.location] || 0) + 1;
  });

  const values = Object.values(grouped);
  const threshold = values.length
    ? values.sort((a, b) => b - a)[Math.floor(values.length * 0.2)]
    : 0;

  return Object.entries(grouped).map(([loc, count]) => ({
    location: loc,
    count,
    risk: count >= threshold ? "high" : "low",
    lat: loc.includes("Colombo") ? 6.9271 : 7.8731,
    lng: loc.includes("Colombo") ? 79.8612 : 80.7718,
  }));
}

export async function sendEmailtoUser(user) {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/admin/send-user-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: user.email,
        name: user.name || "User",
        waste_type: user.waste_type,
      }),
    });

    if (!res.ok) {
      // Handle HTTP errors
      return { status: "error", message: `HTTP error ${res.status}` };
    }

    const data = await res.json(); // safely parse JSON
    return data;
  } catch (err) {
    return { status: "error", message: err.message || "Unknown error" };
  }
}
