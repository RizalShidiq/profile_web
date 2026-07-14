export default function Footer() {
  return (
    <footer className="bg-surface-dark border-t border-border-card py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">code</span>
          <span className="text-white font-bold text-lg">Rizal Nur Afifuddin Shidiq</span>
        </div>
        <div className="text-gray-500 text-sm">© {new Date().getFullYear()} Rizal Nur Afifuddin Shidiq. All rights reserved.</div>

      </div>
    </footer>
  );
}
