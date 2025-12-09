import Navbar from "./components/navbar";
import Home from "./views/home";
import Footer from "./components/footer";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";



function App() {
  return (
    <>
      <Navbar />
      <Home />
      <RegisterPage />
      <LoginPage />
      <Footer />
    </>
  );
}

export default App;

