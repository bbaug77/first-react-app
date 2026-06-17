import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';  
import { Link } from 'react-router-dom';
  
  function Users() {
  const { id } = useParams();
  const [user, setUser] = useState({});

   async function fetchUser() {
    const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
    setUser(data);
    console.log(data);
   }
        


  // fetch (`https://jsonplaceholder.typicode.com/users/${id}``)
   
  useEffect(() => {
     fetchUser();
  }, []);

  
  return (
    <div>
      <Link to="/">Back to Home</Link>
      <h1>Users</h1>
      <p>Here are our users!</p>
      <p>Welcome, {user.name}!</p>
      <p>Your username is {user.username} and your email is {user.email}.</p>
      <p>We hope you enjoy your stay here.</p>
      <p>Feel free to explore our website and learn more about us.</p>
    </div>
  );
}

export default Users;