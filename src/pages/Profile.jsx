import { useUser } from "../context/UserContext";

const Profile = () => {
  const { email, logout } = useUser();

  return (
    <div className="container mt-5">
      <h2>Perfil</h2>
      <p>Email: {email}</p>
      <button className="btn btn-danger" onClick={logout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
