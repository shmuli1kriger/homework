import { useNavigate } from "react-router";
import UserCard from "./UserCard";
import "./DisplayUsers.css";

export default function DisplayUsers({ users = [] }) {
  const navigate = useNavigate();
  return (
    <div className="usersGrid">
      {users.map(user => (
        <UserCard key={user.id} user={user} onClick={() => navigate(`/users/${user.id}`)} />
      ))}
    </div>
  );
}
