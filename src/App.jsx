import { useState } from "react";
import Welcome from "./pages/Welcome";
import BirthdayJourney from "./pages/BirthdayJourney";
  
function App() {
  const [currentPage, setCurrentPage] = useState("welcome");

  return (
    <>
      {currentPage === "welcome" ? (
        <Welcome onYes={() => setCurrentPage("journey")} />
      ) : (
        <BirthdayJourney />
      )}
    </>
  );
}

export default App;