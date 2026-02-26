import { useState,memo } from "react";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import ImageContainer from '../MovieApis/MovieApis';
import { Link } from 'react-router-dom';

   
export default function Input()
{
    const [ textInput, setTextInput ] = useState('');
    let [ loader , setLoader] = useState(false);

    // Set group of keywords for mapping to a button
    const movieKeywords = ['Action','Sci-fi','Horror','Romance'];

    const [ movieContainer, setMovieContainer ] = useState([]);

    // use the useState() to append the movie keywords to the map function
    const [ keyword, setKeyword ] = useState(movieKeywords)


    // Call the keywords out and append them to the button using map function
    const Keywords = movieKeywords.map(keyword => {
    return(
    <button key={keyword} value={keyword} onClick={getInputData}>{keyword}</button>
    )
    })
   
    function imagePath(path)
    {  
        const mainImageURL = `https://image.tmdb.org/t/p/w500${path}`;
        const imagePath = `/src/assets/MoviePosterImage/${path}`;
        return imagePath;
    }
    
     async function getPopularImages()
    {
     const APIKEY = '78ca8b749dc700ad76bafa2b68f8054f';
     const API = `https://api.themoviedb.org/3/movie/popular?api_key=${APIKEY}`;
    const getData = await axios.get(API,data =>  data.json());
   return getData.data.results;
    } 
    
     
    async function getMovieDetails()
      {
        movieContainer = await getPopularImages();
         if(movieContainer.length < 1)
         {
            return 'Data still loading!!';
         }else{
            return movieContainer;
         }
      }
     console.log(movieContainer)
    // append button values to the input bar
    function getInputData(e)
    {
        const value = e.target.value;
        setTextInput(value);
    }
    
  async function movieMapping() {
  const data = await getMovieDetails();
   return data;
  }
//   console.log(movieMapping())
  const movieImage = movieContainer.map(movieDetail =>{
    //   movieDetail.map(moviePosterImage =>{
        loader = true;
       const img = movieDetail
    return(
    <div key={moviePosterImage.id}>
    <img src={imagePath(img)} alt="" className='moviePoster'/>
    <p className="movie-title">Hello, World getting </p>
     </div>
      )
    //   })
    })

    const movieListed = ImageContainer.map(movie => {
    const img = movie.image;
    return(
    <div key={movie.id}>
    <img src={imagePath(img)} alt="" className='moviePoster'/>
    <p className="movie-title">Hello, World getting </p>
     </div>
    )
   
})
 const [ movieDetail, setMovieDetail ] = useState(movieListed);

    function prevent(e)
    {
        e.preventDefualt();
    }

    function getTextInput()
    {
      return movieDetail;
    }
    return (
        <>
        <div className="InputTab-container">
       <form onSubmit={prevent}>
        <div>
        <input type="text" id="" className="InputTab" placeholder="Enter movie name" name="movieName" 
        value={textInput}  onChange={getInputData} autoComplete="false"/>
        </div>
     </form>
      <div className="movie-keywords-container">
        {Keywords}
      </div>
        </div>
          <main className='movie-container'>
        <p className='headline'>Latest Movies</p>
        <div className='movie-collection'>
        {movieImage}
        </div>
        <Link to={'/'}>
        <div className="see-more-container">
        <p className="see-more-btn">See More <ArrowRight /></p>
        </div>
        </Link>
</main>
 </>
    )
}

