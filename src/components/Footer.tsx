export function Footer() {
  return (
    <footer className="py-12 bg-[var(--color-text-primary)] text-white">
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-400">
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <span className="text-white">Ananth S Mahadev</span>
          <span className="hidden md:inline text-gray-600">|</span>
          <span>AI · Robotics · Software</span>
        </div>
        
        <div>
          &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
