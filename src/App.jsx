import React from "react";
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import EventDetails from "./eventdetails.jsx";
import CallToAction from "./calltoaction.jsx";

function App() {
  return (
    <div>
      <Header />
     
        <EventDetails />
        <CallToAction />
      
      <Footer />
    </div>
  );
}

export default App;
