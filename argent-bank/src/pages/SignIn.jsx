import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, fetchUserProfile } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Tentative de connexion
    const resultAction = await dispatch(loginUser({ email, password }));

    if (loginUser.fulfilled.match(resultAction)) {
      const token = resultAction.payload;

      // 2. Charger le profil
      await dispatch(fetchUserProfile(token));

      // 3. Redirection vers /user
      navigate("/user");
    }
  };

  return (
    <>
      <Header />

      <main className="main bg-dark">
        <section className="sign-in-content">
          <i className="fa fa-user-circle sign-in-icon"></i>
          <h1>Sign In</h1>

          <form onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-wrapper">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {status === "failed" && (
              <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>
            )}

            <button className="sign-in-button" type="submit">
              {status === "loading" ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default SignIn;
