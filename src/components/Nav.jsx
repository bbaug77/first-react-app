import { Link } from 'react-router-dom';


function Nav() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/Users/Ronaldo">Ronaldo</Link>
      <Link to="/Users/Messi">Messi</Link>
      <Link to="/Users/Freddie">Freddie</Link>
    </nav>
  );
}

export default Nav;