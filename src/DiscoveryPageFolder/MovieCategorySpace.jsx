import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightCircle } from "lucide-react";
import movieCategoryAPI from '../DiscoveryPageFolder/MovieCategoryAPI';
import CategoryNavBar from "./CategoryNavBar";

export default function MovieCategorySpace()
{
    const movieThemes = ['Trending', 'Documentary', 'Romantic'];

    const [ movieCategory, setMovieCategory ] = useState(movieCategoryAPI);
    const [ movieTheme, setMovieTheme ] = useState(movieThemes);
        
     const Trending = movieCategory.map(movie =>{
        if(movie.movieCategory === 'Trending')
        {
            return(
                <Link key={movie.id}>
                 <img src={movie.movieImage} className="movieImageTag" />
                 <p>{movie.movieName}</p>
                </Link>
            )
        }
    })

    const Documentary = movieCategory.map(movie =>{
        if(movie.movieCategory === 'Documentary')
        {
            return(
                <Link to={`/About`} key={movie.id}>
                 <img src={movie.movieImage} className="movieImageTag" />
                 <p>{movie.movieName}</p>
                </Link>
            )
        }
    })

    const Romance = movieCategory.map(movie =>{
        if(movie.movieCategory === 'Romance')
        {
            return(
                <Link key={movie.id}>
                 <img src={movie.movieImage} className="movieImageTag" />
                 <p>{movie.movieName}</p>
                </Link>
            )
        }
    })
         
    return(
         <main className="movie-categories-container">
            <div className="category-container">
            <h2>Trending</h2>
                <div className="movie-category">
              {Trending}
                <button className="See-more-movie-category-btn movieImageTag" size={30}>see More </button>
                </div>
            </div>

             <div className="category-container">
            <h2>Documentary</h2>
                <div className="movie-category">
              {Documentary}
              <button className="See-more-movie-category-btn movieImageTag">See More</button>
                </div>
            </div> 
            
            <div className="category-container">
            <h2>Romance</h2>
                <div className="movie-category">
              {Romance}
              <button className="See-more-movie-category-btn movieImageTag">See More</button>
                </div>
            </div>
         </main>
    )
}