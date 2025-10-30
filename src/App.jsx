import { Routes, Route, Link } from "react-router-dom"

import About from "./pages/About"
import Home from "./pages/Home"
import Location from "./pages/Location"
import NotFound from "./pages/NotFound"
import UserList from "./pages/UserList"
import UserDetails from "./pages/UserDetails"

// App will work as an organizer/controller for all of our different pages
function App() {

  return (
    <>

    {/* In react we NEVER use anchor tags for internal navigation */}

     <nav>
      <Link to="/">Home</Link>
      <br />
      <Link to="/about">About</Link>
      <br />
      <Link to="/location/countries">See Locations</Link>
      <br />
      <Link to="/all-users">See all users</Link>
     </nav>
      

      {/* {url === "/" ? <Home /> : null}
      {url === "/about" ? <About /> : null} */}


      <Routes>
        {/* this is where we will organize the difference access points to the different pages */}
        <Route path="/" element={ <Home /> } />
        <Route path="/about" element={ <About /> }/>
        <Route path="/location/countries" element={ <Location />} />
        <Route path="/all-users" element={ <UserList /> }/>
        <Route path="/user-details/:userId/:username" element={ <UserDetails /> } />

        {/* error handling */}
        <Route path="*" element={ <NotFound /> }/>


      </Routes>

       <h5>This will also always appear</h5>

    </>
  )
}

export default App