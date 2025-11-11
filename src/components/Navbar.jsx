// ./components/Navbar.jsx
export default function Navbar({ children }) {
  return (
    <div>
      {/* Fixed Navbar at top */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="mx-auto md:mx-[100px] lg:mx-[200px] flex items-center justify-between p-4">
          <h1 className="font-bold text-xl">My Wonders</h1>
          <ul className="flex gap-4 text-gray-600">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Add top padding so content isn't hidden behind fixed navbar */}
      <main className="pt-20">{children}</main>
    </div>
  );
}
