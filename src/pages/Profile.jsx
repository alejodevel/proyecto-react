const Profile = () => {
  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">Perfil de Usuario</h2>

      <p className="fs-5">
        Email: <strong>usuario@pizzeria.cl</strong>
      </p>

      <button className="btn btn-outline-danger mt-3">Cerrar sesión</button>
    </div>
  );
};

export default Profile;
