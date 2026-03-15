import Header from "../components/Header";
import Footer from "../components/Footer";
import AccountCard from "../components/AccountCard";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { updateUserProfile, fetchUserProfile } from "../features/auth/authSlice";

function User() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // 👉 Mettre à jour les champs quand user arrive
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
    }
  }, [user]);

  const handleSave = () => {
    dispatch(updateUserProfile({ firstName, lastName }));
    setEditing(false);
  };

  return (
    <>
      <Header />

      <main className="main bg-dark">
        <div className="header">
          {!editing ? (
            <>
              <h1>
                Welcome back
                <br />
                {user?.firstName} {user?.lastName}!
              </h1>

              <button className="edit-button" onClick={() => setEditing(true)}>
                Edit Name
              </button>
            </>
          ) : (
            <div className="edit-form">
              <h1>Edit your name</h1>

              <div className="input-wrapper">
                <label>First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="input-wrapper">
                <label>Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="edit-buttons">
                <button className="save-button" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="cancel-button"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <h2 className="sr-only">Accounts</h2>

        <AccountCard
          title="Argent Bank Checking (x8349)"
          amount="$2,082.79"
          description="Available Balance"
        />

        <AccountCard
          title="Argent Bank Savings (x6712)"
          amount="$10,928.42"
          description="Available Balance"
        />

        <AccountCard
          title="Argent Bank Credit Card (x8349)"
          amount="$184.30"
          description="Current Balance"
        />
      </main>

      <Footer />
    </>
  );
}

export default User;
