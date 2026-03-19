export default function RoleMessage({ role }) {
  if (!role) return null;
  return <p className="role-message">Welcome {role === "admin" ? "Admin" : "Customer"}</p>;
}
