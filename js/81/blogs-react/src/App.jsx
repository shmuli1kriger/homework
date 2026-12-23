import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router';
import Header from './Header.jsx';
import getUsers from './getUsers.js';
import DisplayUsers from './DisplayUsers.jsx';
import UserPosts from './UserPosts.jsx';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(u => setUsers(u ?? []));
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <>
              <Header/>
              <Outlet/>
            </>
          }>
            <Route index element={<DisplayUsers users={users}/>}/>
            <Route path="users/:userId" element={<UserPosts users={users}/>}/>
            <Route path='*' element={<Navigate to="/" replace/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
