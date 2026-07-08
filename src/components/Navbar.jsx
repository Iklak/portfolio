import Button from "./Button";

function Navbar() {
  const menu = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold cursor-pointer hover:text-blue-400 transition duration-300">
          Iklakh Hussain
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">
          {menu.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-blue-400 transition duration-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <Button
          text="Resume"
          color="bg-blue-600"
          onClick={() =>
            window.open("https://github.com/Iklak/resume", "_blank")
          }
        />
      </div>
    </nav>
  );
}

export default Navbar;
