import { Button } from "../components/Button"
import { useEffect, useState } from "react"
import axios from "axios"
import { Navigate, useNavigate } from "react-router-dom"

export const Appbar = () => {
  return (
    <div className="flex justify-between shadow h-14 bg-slate-50">
      <div className="flex flex-col justify-center m-4 ">
        PayTM App
      </div>
      <div className="flex">
        <div className="flex flex-col justify-center mr-4 h-full">
          Hello
        </div>
        <div className="flex rounded-full h-12 w-12 bg-slate-400 justify-center mr-2 mt-1">
          <div className="flex flex-col justify-center h-full text-xl ">
            U
          </div>
        </div>
      </div>
    </div>
  )
}

export const Balance = ({ value }) => {
  return (
    <div className="flex  ml-4">
      <div className="font-bold text-lg">
        Your balance
      </div>
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox=" 0 0 24 17" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>

      </div>
      <div className="font-semibold ml-3 mt-0.5">
        Rs {value}
      </div>

    </div>
  )
}
//debouncing
export const Users = () => {

  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3003/api/v1/user/bulk?filter=" + filter)
      .then(response => {
        setUsers(response.data.user)
      })


  }, [filter])

  return (
    <div>
      <div className="font-bold text-lg pl-4 bg-slate-50 shadow ">
        Users
      </div>
      <div className="my-2">
        <input onChange={(e) => {
          setFilter(e.target.value);
        }} className="w-full border rounded border-slate-200 px-2 py-1.5 " type="text" placeholder="Search users..."></input>
      </div>

      <div>
        {users.map(user => <User user={user} />)}
      </div>

    </div>
  )
}

function User({ user }) {
  const navigate = useNavigate();
  return (
    <div className="flex justify-between mt-5">
      <div className="flex">
        <div className="bg-slate-400 rounded-full ml-3 flex justify-center w-12 h-12 ">
          <div className="flex flex-col h-full text-xl justify-center">
            {user.firstName[0]}
          </div>
        </div>
        <div className="flex flex-col justify-center ml-3">
          <div>
            {user.firstName} {user.lastName}
          </div>
        </div>
      </div>

      <div className="mr-4">
        <Button onClick={(e) => {
          navigate("/sendmoney?id=" + user._id + "&name=" + user.firstName)
        }} label={"Send Money"}></Button>
      </div>
    </div>
  )
}


export default function Dashboard() {

  return (
    <div>
      <Appbar></Appbar>
      <div className="mt-4">
        <Balance value={"14657.56"} ></Balance>
      </div>
      <div className="mt-4">
        <Users></Users>
      </div>
    </div>
  )
}