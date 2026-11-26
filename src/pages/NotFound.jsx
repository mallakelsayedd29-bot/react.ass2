import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-6xl font-bold text-brand-600">404</h1>
      <p className="mt-2 text-slate-500">This page does not exist</p>
      <Link to="/" className="btn mt-6">
        Back to home
      </Link>
    </div>
  );
}
