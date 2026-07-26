import { useState } from "react";
import api from "../../api/api";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    name: "",
    number: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // handle input fileds change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit to login
  let handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", formData);
      toast.success(res.data.message);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setTimeout(() => {
        navigate("/");
        setFormData({
          name: "",
          number: "",
        });
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "login Falied! try again");
      setLoading(false);
    }
  };

  return (
    <div className="main-container">
      <div className="login-container">
        <h2 className="login-title">login to your account</h2>
        <form className="login-form" onSubmit={handlesubmit}>
          <fieldset disabled={loading}>
            <div className="form-group">
              <label>Name : </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Number : </label>
              <input
                type="number"
                name="number"
                value={formData.number}
                onChange={handleChange}
                required
              />
            </div>

            {formData.name !== "" && formData.number !== "" && (
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "login..." : "Login"}
              </button>
            )}
          </fieldset>
        </form>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
          className="custom-toast-container"
          toastClassName="custom-toast"
          bodyClassName="custom-toast-body"
        />
      </div>
    </div>
  );
}
