import Header from "../components/Header";
import Footer from "../components/Footer";
import AccountCard from "../components/AccountCard";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { updateUserProfile } from "../features/auth/authSlice";

function User() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");


  useEffect(() => {
    if (user) {
      setUserName(user.userName);
      setFirstName(user.firstName);
      setLastName(user.lastName);
    }
  }, [user]);

  const handleSave = () => {
      dispatch(updateUserProfile({ userName }));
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
                  <h1>Edit user info</h1>

                <div className="input-row">
                  <label>User name:</label>
                  <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
                </div>

                <div className="input-row">
                  <label>First name:</label>
                  <input type="text" value={firstName} disabled />
                </div>

                <div className="input-row">
                  <label>Last name:</label>
                  <input type="text" value={lastName} disabled />
                </div>

                <div className="edit-buttons">
                  <button className="save-button" onClick={handleSave}>
                    Save
                  </button>
                  <button className="cancel-button" onClick={() => setEditing(false)}>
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
