import React, { useState,useEffect } from 'react'

function App() {
  const URL = "https://jsonplaceholder.typicode.com/users";
  const[userData,setUserData] = useState([]);
  const[loading,setLoading] = useState(false)
  const[isError,setIsError] = useState({status:false,msg:''})

  const fetchUsersData = async (apiURL) =>{
    setLoading(true)
    setIsError({status:false,msg:''});
  try{
       console.log('hello')
    const response = await fetch(apiURL);
    const data = await response.json();
    console.log('data',data);
    setUserData(data);
    setLoading(false);
    setIsError({status : false , msg: ''})
    if(response.status === 404){
      throw new Error("data not found");
    }
  }catch(error){
    console.log(error.message)
    setLoading(false)
    setIsError({status: true,
      msg:error.message || 'Something went wrong,Please try again!'})
  }
  }

  useEffect(() =>{
    fetchUsersData(URL)
  },[])

  if(loading){
    return <div>
      <h1>Loading...</h1>
    </div>
  }
  // if(isError?.status){} this or the below are the same

  if(isError && isError.status){
    return<div>
      <h3 style={{color:'red'}}>{isError && isError.msg }</h3>
    </div>
  }
  return (
    <div>
      <ul>
        {userData.map((eachUser) =>{
          const{id,name,email} = eachUser;
          return <li key={id}>
            <div>{name}</div>
            <div>{email}</div>
          </li>
        })}
      </ul>
    </div>
  )
}

export default App
