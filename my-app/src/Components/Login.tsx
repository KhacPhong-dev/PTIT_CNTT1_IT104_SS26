import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const validUser = {
    email: "admin@gmail.com",
    password: "123456",
    role: "admin",
  };
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      form.email === validUser.email &&
      form.password === validUser.password &&
      form.role === validUser.role
    ) {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/account");
    } else {
      alert("Đăng nhập thất bại!");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "300px", margin: "0 auto" }}>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Nhập email"
          value={form.email}
          onChange={handleChange}
          style={{ display: "block", margin: "10px 0", width: "100%", padding: "5px" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Nhập mật khẩu"
          value={form.password}
          onChange={handleChange}
          style={{ display: "block", margin: "10px 0", width: "100%", padding: "5px" }}
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={{ display: "block", margin: "10px 0", width: "100%", padding: "5px" }}
        >
          <option value="">-- Chọn quyền --</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <button type="submit" style={{ width: "100%", padding: "5px" }}>
          Đăng nhập
        </button>
      </form>
    </div>
  );
}

export default Login;
