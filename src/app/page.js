"use client"
import { useState, useRef } from "react";
import styles from "./page.module.css";
import axios from "axios";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
export const logout = () => {
  Cookies.remove("token", { path: "/" });
  Cookies.remove("RoleId", { path: "/" });
  Cookies.remove("userAction", { path: "/" });
  Cookies.remove("userId", { path: "/" });
  Cookies.remove("userName", { path: "/" });
}
export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [passCode, setPassCode] = useState('');
  const [errors, setErrors] = useState({});
  const [showErrorMsg, setShowErrorMsg] = useState(false);
  const passwordRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const validate = () => {
    const errorsd = {};
    if (!username) errorsd.username = 'User Id Required';
    if (!passCode) errorsd.passCode = 'Required';
    return errorsd;
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      let payload = {
        username: username,
        password: passCode
      };
      if (navigator.onLine) {
        let response = await axios.post('https://api.dev.nidhi.apcfss.in/login/authenticate', payload).then((res) => res.data)
        if (response) {
          const token = response?.access_token;
          const refrshToken = response?.refresh_token;
          const userId = username;
          Cookies.set("token", token, {
            expires: 1, // days
            path: "/", // cookie available for entire site
            secure: true, // HTTPS only
            sameSite: "strict"
          });
          Cookies.set("refrshToken", refrshToken, { expires: 1, path: "/" });
          Cookies.set("userId", userId, { expires: 1, path: "/" });
          let displayName = "";
          const base64Url = token?.split(".")[1];
          if (base64Url !== undefined) {
            const base64 = base64Url.replace("-", "+").replace("_", "/");
            displayName = JSON.parse(window.atob(base64)).name;
            Cookies.set("userName", displayName, { expires: 1, path: "/" });
          }
          router.push("/dashboard");
        } else {
          logout();
          Swal.fire({
            text: "UnAuthorization Login",
            icon: "warning",
          });
        }
      } else {
        Swal.fire({
          text: "Check Your Internet. And Try Again !",
          icon: "warning"
        })
      }
    }
  }
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <form className="form_adjust" onSubmit={handleSubmit}>
            <div className="login-head">
              <h1> Login </h1>
              <p>Hello ! Let's get Started</p>
            </div>

            <input
              name="username"
              placeholder="User ID"
              type="text"
              aria-label="User ID"
              aria-describedby="basic-addon1"
              className="form-control user-form"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {errors.username && <div className="text-error">{errors.username}</div>}

            <input
              placeholder="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              aria-label="Password"
              aria-describedby="basic-addon1"
              className="form-control pass-form"
              autoComplete="off"
              ref={passwordRef}
              onChange={(e) => setPassCode(e.target.value)}
            />
            <button type="submit" className="btn btn-link pass-icon" >
              Login
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
