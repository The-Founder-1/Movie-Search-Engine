import {Home,Folder,Compass } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
export default function Navbar()
{
    const [ clicked, setClicked ] = useState(false);
    const active = () =>{
        return {color:'aqua'}
    }
    const unactive = () =>{
        return {color:'white'}
    }
    const btn = clicked ? active : unactive; 
    const iconsFolder = [
        {
            id:1,
        icon:Home,
        text:'Home',
        path:''
    }, {
        id:2,
        icon:Compass,
        text:'Discover',
        path:'Discover'
    },
    {    id:3,
        icon:Folder,
        text:'Collections',
        path:'Collections'
    }
]


const navBarIcon = iconsFolder.map(icon =>{
     return(<Icons icons={icon} key={icon.id}/>)
    
})

function Icons({icons})
{
    return(
        <div className="Navbar-child-container" key={icons.text}>
            <Link>
            {/* to={`/${icon.path}`} */}
            <div className="link-container">
        <icons.icon className="icon" size={24}  style={{btn}}/>
        <span>{icons.text}</span>
            </div>
       </Link> 
    </div>
    )
}
    return(
        <div className="Navbar-container">
     {navBarIcon}
        </div>
    )
}