import React from "react";
import styled from "styled-components";
import Logo from "../components/Logo";
const HomeContainer = styled.div`
background-color: white;
height: 150vh;
box-shadow: 0 0px 50px rgba(166, 0, 255, 0.7);
margin:0 2rem auto;
border-radius: 50px;
`

function Home ({logoUrl}){
    return(
        <HomeContainer>
            <Logo/>
        </HomeContainer>
    )
}

export default Home;