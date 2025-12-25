import Navbar from "./components/navbar";
import Home from "./views/home";
import Pizza from "./views/Pizza";
// import Cart from "./components/Cart";
import Footer from "./components/footer";

// import RegisterPage from "./pages/RegisterPage";
// import LoginPage from "./pages/LoginPage";



function App() {
  return (
    <>
      <Navbar />
      {/* <Cart /> /> */}
      <Home />
      <Pizza />
      {/* <RegisterPage /> */}
      {/* <LoginPage /> */}
      <Footer />
    </>
  );
}

export default App;

