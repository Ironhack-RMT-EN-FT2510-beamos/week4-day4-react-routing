import { Link, useSearchParams } from "react-router-dom"
import allUsers from "../data/users.json"

function UserList() {

  const [searchParam, setSearchParams] = useSearchParams()
  const courseSearch = searchParam.get("course")
  const handleSelect = (event) => {
    console.log(event.target.value)
    if (event.target.value === "") {
      setSearchParams() // clear all search queries
    } else {
      setSearchParams({
        course: event.target.value,
      })
    }


  }

  return (
    <div>
      
        <h3>This is a list for our users</h3>

        <label htmlFor="">Filter by course: </label>
        <select name="course" onChange={handleSelect}>
          <option value="">All</option>
          <option value="web">Web Dev</option>
          <option value="ux">UX/UI</option>
          <option value="data">Data</option>
        </select>

        <ul>
          {/* here we will do some filtering */}
          {allUsers
          .filter((eachUser) => {
            if (courseSearch === null) {
              return true // if there are no filter selected, add all elements to the array
            }
            if (eachUser.course === courseSearch) {
              return true
            } else {
              return false
            }
          })
          .map((eachUser) => {
            return (
              <p key={eachUser.id}><Link to={`/user-details/${eachUser.id}/${eachUser.username}`} >{eachUser.username}</Link></p>
            )
          })}
        </ul>

    </div>
  )
}
export default UserList