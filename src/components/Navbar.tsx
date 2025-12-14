import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="navbar bg-base-300 px-8 py-5">
      <span className="text-xl font-bold flex-1 text-indigo-600">
        Yuno Memory Hub
      </span>

      {user && (
        <button
          className="btn btn-error cursor-pointer text-gray-500"
          onClick={logout}
        >
          Cerrar sesión
        </button>
      )}
    </div>
  );
}
