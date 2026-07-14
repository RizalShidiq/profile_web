import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#112117] border-t border-[#254632] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">code</span>
          <span className="text-white font-bold text-lg">Rizal Nur Afifuddin Shidiq</span>
        </div>
        <div className="text-gray-500 text-sm">© {new Date().getFullYear()} Rizal Nur Afifuddin Shidiq. All rights reserved.</div>
        <div className="flex gap-6">
          <Link className="text-gray-500 hover:text-primary text-sm transition-colors" href="#">Privacy Policy</Link>
          <Link className="text-gray-500 hover:text-primary text-sm transition-colors" href="#">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
