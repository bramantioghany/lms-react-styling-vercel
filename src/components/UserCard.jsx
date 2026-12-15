import { Link } from "react-router-dom";
import Card from "./Card";
import StatusBadge from "./StatusBadge";

export default function UserCard({ user }) {
  return (
    <Link to={`/users/${user.id}`}>
      <Card hover>
        <div className="flex items-center gap-4">
          <img src={user.image} alt={user.firstName} className="h-14 w-14 rounded-full bg-brand-50" />
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{user.firstName} {user.lastName}</h3>
            <p className="truncate text-sm text-slate-500">{user.email}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="truncate text-slate-600">{user.company?.title}</span>
          <StatusBadge status={user.role} />
        </div>
      </Card>
    </Link>
  );
}