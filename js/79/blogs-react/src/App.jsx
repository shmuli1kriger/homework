import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import getUsers from './getUsers.js';
import DisplayUsers from './DisplayUsers.jsx';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(u => setUsers(u ?? []));
  }, []);

  return (
    <>
      <Header/>
      <DisplayUsers users={users}/>
    </>
  )
}
