export async function loginUser(username, password) {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) return { success: true, token: data.access_token };
    return { success: false, error: data.detail || "Login failed" };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function registerUser(username, email, password) {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });
    const data = await res.json();
    if (res.ok) return { success: true };
    return { success: false, error: data.detail || "Registration failed" };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
