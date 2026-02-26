import { useState } from "react";


export default function CategoryNavBar()
{
    const moviesCategories = ['Action','Sci-fi','Kids Show','Horror','Documentary'];
    const [ movieCategory, setMovieCategory ] = useState(moviesCategories);
    const Categories = movieCategory.map((tag,i) =>{
       return(
            <div className='movieTag'key={i}>{tag}</div>
       )
    })
  
  return(
     <main className="movieCategories">
  {Categories}
     </main>
  ) 
}