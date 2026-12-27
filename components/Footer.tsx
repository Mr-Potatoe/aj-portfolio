export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} AJ Arns Jayme. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="https://github.com/Mr-Potatoe" target="_blank" className="hover:text-indigo-600">GitHub</a>
          <a href="https://www.facebook.com/kenshine.hizaru" target="_blank" className="hover:text-indigo-600">Facebook</a>
          <a href="https://www.instagram.com/frankienstine4" target="_blank" className="hover:text-indigo-600">Instagram</a>
          <a href="mailto:jaymeajarns@gmail.com" className="hover:text-indigo-600">Email</a>
        </div>
      </div>
    </footer>
  );
}
