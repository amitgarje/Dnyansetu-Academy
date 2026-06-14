const token = "we will fetch it";

async function run() {
  const loginRes = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@dnyansetu.com", password: "admin" })
  });
  const loginData = await loginRes.json();
  console.log("Login:", loginData);

  const statsRes = await fetch("http://localhost:8080/api/admin/stats", {
    method: "GET",
    headers: { "Authorization": `Bearer ${loginData.token}` }
  });
  
  if (!statsRes.ok) {
    const err = await statsRes.text();
    console.log("Stats Error:", err);
  } else {
    const data = await statsRes.json();
    console.log("Stats Success:", data);
  }
}

run();
