export default function Login() {
  const login = async () => {
    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "tenant@admin.com",
        password: "admin123"
      })
    });
    const data = await res.json();
    alert(data.token);
  };

  return <button onClick={login}>Login</button>;
}
