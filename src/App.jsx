import React from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Section from "./components/Section";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="App">
      <Header />
      <div id="main">
        <Main />
      </div>
      <div id="section">
        <Section />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
}

export default App;
