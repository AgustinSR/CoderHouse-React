import {Link} from "react-router-dom";

function Layout() {
  return (
    <>  
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/electronica">Electronica</Link></li>
          <li><Link to="/ropa">Ropa</Link></li>
          <li><Link to="/juguetes">Juguetes</Link></li>
        </ul>
      </nav>     
    </>
  )
}

export default Layout
