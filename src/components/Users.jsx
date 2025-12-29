import React from 'react'

const Users = () => {

    async function getUserData() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        if (!response.ok) {
          throw new Error(`Network error ${response.status}`); // fixed backticks
        }
        const userData = await response.json();
        return userData;
      } catch (error) {
        console.error('error fetching user data', error);
        throw error;
      }
    }
  return (
    <div>
        
    </div>
  )
}

export default Users


// Logs the promise (optional)
console.log(getUserData());

// Display user data
getUserData()
  .then(user => {
    const container = document.getElementById('container');
    container.innerHTML = `
      <h1>user name ${user.name}</h1>
      <h2>user email ${user.email}</h2>
    `; // fixed backticks and closed h2
  })
  .catch(error => {
    console.error('error displaying user data', error);
  });
export default Users();