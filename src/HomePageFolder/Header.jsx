import ImageContainer from "../MovieApis/MovieApis"
import { useState, useMemo } from "react"
export default function Header()
{

   const imgNumber = Math.floor(Math.random() * ImageContainer.length);
   const img = useMemo(() =>{
      const img = ImageContainer[imgNumber].image;
      return img;
   },[ImageContainer]);
  
    return (
        <div className="hero-container-image" style={{backgroundImage: `url('/src/assets/MoviePosterImage/${img}')`}}>
         <div className="hero-inner-container">
        <div className="Logo">ShantyHouse</div>
        <div className="hero-text-container"> 
            <h1 className="Hero-text-1">Discover Any Movie</h1>
            <p className="Hero-text-2">No #1 Movie Search Engine</p>
        </div>
        </div>   
        </div>
    )
}