import React from "react";
import Titulo from "./components/Titulo";
import Header from "./components/Header";
import SubTitulo from "./components/SubTitulo";
import AddItem from "./components/AddItem";
import Card from "./components/Card";
import Corpo from "./components/Corpo";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-6 py-8 min-h-screen">
        <Corpo />
      </section>
      <Footer />
    </>
  );
}

export default App;
