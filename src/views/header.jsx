const Header = () => {
  return (
    <header className="text-center text-white py-5" 
      style={{
        backgroundImage: "url('/header-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="fw-bold">¡Pizzería Mamma Mia!</h1>
      <p>¡Tenemos las mejores pizzas que podrás encontrar!</p>
    </header>
  );
};

export default Header;
