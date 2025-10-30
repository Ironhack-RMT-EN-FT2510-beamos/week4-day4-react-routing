import { Link } from "react-router-dom"

function About() {
  return (
    <div>
      
      <h2>Get to know our company!</h2>

      <p>We create websites with React!</p>

      <Link style={{color: "green"}} to="/">Go back</Link>

    </div>
  )
}
export default About