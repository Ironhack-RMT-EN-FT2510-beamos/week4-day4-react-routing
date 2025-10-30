import { Link } from "react-router-dom"
import allUsers from "../data/users.json"

function UserList() {
  return (
    <div>
      
        <h3>This is a list for our users</h3>

        <ul>
          {allUsers.map((eachUser) => {
            return (
              <p key={eachUser.id}><Link to={`/user-details/${eachUser.id}/${eachUser.username}`} >{eachUser.username}</Link></p>
            )
          })}
        </ul>

    </div>
  )
}
export default UserList