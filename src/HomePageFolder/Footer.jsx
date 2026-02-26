// import { Mail, User, Code} from "lucide-react";
// import { Link } from "react-router-dom";
// export default function Footer()
// {
//     const FooterIcons = [
//         {
//             icon:Mail,
//             text: 'Contact',
//             path :'mailto:enechukwufrancis@4gmail.com'

//         }, {
//             icon:User,
//             text: 'Developer',
//             path :'/twitterpage'

//         },{
//             icon:Code,
//             text: 'Build 0.1.0',
//             path :''

//         }
//     ]

//     const currentYear = new Date().getFullYear().toString();
//     return (
//         <>
//         <footer className="footer-container">
//             <div className="footer-icons-container"> 
//                 {FooterIcons.map(icon =>{
//                  return( <>
//             <Link to={`${icon.path}`} key={icon.text}>
//              <icon.icon className="icon" size={25} /> 
//             <span>{icon.text}</span>
//             </Link>
//             </>)})}
//             </div>
//         <p>All Right To co {currentYear}</p>
//         <p>&copy; {currentYear} ShantyHouse &bull; </p>
//         </footer>
//         </>
//     )
// }