"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { fetchWithToken } from "@/utils/api";

type User = { id: string; userId: string; name: string; image?: string };

export default function AdminUsersPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    if (user?.role !== "A") {
      router.push("/dashboard");
      return;
    }

    const token = localStorage.getItem("token");
    fetchWithToken("/api/users", token || "").then((data) => setUsers(data));
  }, [user, router]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">All Users</h1>
      <div className="grid grid-cols-3 gap-4">
        {users.map((u) => (
          <div key={u.id} className="border p-4 rounded flex flex-col items-center">
            {u.image && (
              <img
                src={u.image}
                alt={u.name}
                className="w-16 h-16 rounded-full mb-2"
              />
            )}
            <p>{u.name}</p>
            <p>{u.userId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
