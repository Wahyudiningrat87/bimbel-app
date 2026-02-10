import Link from "next/link";
import { auth, signIn, signOut } from "@/auth";
import { BookOpen, LogOut, LayoutDashboard } from "lucide-react";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b">
      <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
        <BookOpen size={28} />
        <span>BimbelCerdas</span>
      </div>

      <div className="flex gap-6 items-center">
        <Link href="#programs" className="text-gray-600 hover:text-blue-600">Program</Link>
        <Link href="#pricing" className="text-gray-600 hover:text-blue-600">Biaya</Link>
        
        {session ? (
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard" 
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <form action={async () => { "use server"; await signOut(); }}>
              <button className="text-gray-500 hover:text-red-500 transition">
                <LogOut size={20} />
              </button>
            </form>
          </div>
        ) : (
          <form action={async () => { "use server"; await signIn(); }}>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
              Daftar
            </button>
          </form>
        )}
        
      </div>
    </nav>
  );
}