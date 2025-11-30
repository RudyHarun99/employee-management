import Link from "next/link";

export default function Sidebar() {
  const menu = [
    { path: "/dashboard", label: "Home" },
    { path: "/dashboard/admin", label: "Admin" },
  ];

  return (
    <div className="w-64 h-screen bg-[#1e293b] text-gray-200 flex flex-col p-5">
      <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
      <nav className="flex flex-col gap-4">
        {menu.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className="hover:text-[#3b82f6] transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
