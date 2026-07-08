import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <h2 className="text-3xl font-bold text-blue-500">Iklakh Hussain</h2>

            <p className="text-gray-400 mt-4 leading-7">
              Full Stack Web Developer passionate about building modern,
              responsive, and user-friendly web applications using React,
              Tailwind CSS, Node.js, Express, and MongoDB.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-blue-500 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-blue-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>

            <div className="flex gap-5 text-2xl">
              <a
                href="https://github.com/Iklak"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="iklakhhussain1503@gamil.com"
                className="hover:text-blue-500 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Iklakh Hussain. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
