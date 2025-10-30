import { useParams } from "react-router-dom"

import allUsers from "../data/users.json"

function UserDetails() {

  // useParams will return an object that has ALL the info of the dynamic params in the URL
  const params = useParams()
  console.log(params)

  const userToRender = allUsers.find((eachUser) => {
    return eachUser.id === params.userId
  })
  console.log(userToRender)

  //todo if the name in the url doesn't match one of the names in the list, generate an error

  // guard clause for handling potential errors
  if (!userToRender) {
    // if userToRender does not exist (null, undefined, "")
    return (
      <div>
        <h3>No user found with that ID</h3>
      </div>
    )
  }

  return (
    <div>
      
        <h4>User Details</h4>

        <p>This is the details of the user: <span>{userToRender.username}</span> . ID:<span>{userToRender.id}</span></p>

        <p>City: {userToRender.city}</p>
        <p>Course: {userToRender.course}</p>

    </div>
  )
}
export default UserDetails