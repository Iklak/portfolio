import React from "react";
import Button from "./Button";

function Hero() {
  return (
    <section className="bg-black text-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* left-section */}
        <div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <span className="text-blue-500">Iklakh Hussain</span>
            <br />
            Full Stack Web Developer
          </h1>
          <p className="text-gray-400 mt-6 text-lg leading-8">
            I build responsive, modern, and user-friendly web applications using
            React, Tailwind CSS, Node.js, Express, and MongoDB. I enjoy creating
            clean, scalable, and interactive web experiences.
          </p>
          <div className="flex gap-4 mt-8">
            <Button text="View Projects" color="bg-blue-600" />

            <Button text="Contact Me" color="bg-gray-700" />
          </div>
          <div className="flex gap-5 mt-8">
            <a
              href="https://github.com/Iklak"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
        {/* right section */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
            alt="Laptop"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
