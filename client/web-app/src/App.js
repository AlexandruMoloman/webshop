import React from "react";
import Home from "./pages/Home";
import styled from "styled-components"; // <- styled-components

const MainContainer = styled.div`
  background-color: black;
  padding: 2rem;
  
`;

function App() {
  return (
    <MainContainer>
      <Home />
    </MainContainer>
  );
}

export default App;
