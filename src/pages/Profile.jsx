import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import Feed from "../components/Feed";
import Spinner from "../components/Spinner";

export default function Profile() {
  const { user } = useAuth();

  if (!user) return <Spinner />;

  const birth = user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString("en-GB") : "-";

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Avatar user={user} size={90} />

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-slate-500">@{user.username}</p>
          </div>

          <Link to="/change-password" className="btn-light">
            Change password
          </Link>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="break-all font-medium">{user.email}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Date of birth</dt>
            <dd className="font-medium">{birth}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Gender</dt>
            <dd className="font-medium capitalize">{user.gender || "-"}</dd>
          </div>
        </dl>
      </section>

      <div>
        <h2 className="mb-3 text-lg font-semibold">My posts</h2>
        <Feed only="me" />
      </div>
    </div>
  );
}
