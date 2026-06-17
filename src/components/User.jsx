
function User({ id, name, username, email }) {
  return (
    
        <div key={id} style={{border: `2px solid black`, padding: "10px"}}>
          <div>{id}</div>
          <div>{name.toUpperCase()}</div>
          <div>{username}</div>
          <div>{email}</div>
        </div>
  );
}

export default User;