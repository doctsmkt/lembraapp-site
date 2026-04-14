"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Bell, Loader2 } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex flex-col items-center justify-center px-4">
      <div className="text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
            <Bell className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">
            Lembra<span className="text-green-600">App</span>
          </span>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-10 max-w-sm w-full">
          <div className="flex items-center justify-center mb-4">
            <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
          </div>
          <h1 className="text-xl font-extrabold text-gray-900 mb-2">
            Painel do cliente em breve
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Estamos preparando tudo para você. Redirecionando para o login...
          </p>
          <div className="mt-6 w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-green-600 h-1.5 rounded-full animate-pulse w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
}
