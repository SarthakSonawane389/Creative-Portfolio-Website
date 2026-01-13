import { Link } from "react-router-dom"
import Container from "../ui/Container";
function Navbar (){
    return (
        <nav style={{padding:"0 16px",borderBottom:"1px solid var(--border)"}}>
           <Container>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <strong>Creative Portfolio</strong>
             <div style={{display:"flex",gap:"16px"}}>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
             <Link to="/about">About</Link>
            </div>
            </div>
            </Container>
        </nav>
    )
}
export default Navbar;