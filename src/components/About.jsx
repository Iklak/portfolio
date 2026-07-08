import PIC from "../assets/PIC.jpg";
function About() {
  return (
    <section id="about" className="bg-gray-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div className="flex justify-center">
          <img
            src={PIC}
            alt="Iklakh Hussain"
            className="w-80 rounded-3xl shadow-2xl border-4 border-blue-500"
          />
        </div>

        <div>
          <h2 className="text-5xl font-bold mb-8">About Me</h2>

          <p className="text-gray-400 leading-8 text-lg">
            Hi, I'm{" "}
            <span className="text-blue-500 font-semibold">Iklakh Hussain</span>,
            a Full Stack Web Developer passionate about creating modern,
            responsive, and scalable web applications. I enjoy working with
            React, Tailwind CSS, Node.js, Express, and MongoDB while
            continuously learning new technologies.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10">
            <div>
              <h3 className="font-bold text-blue-500">Experience</h3>

              <p>Fresher</p>
            </div>

            <div>
              <h3 className="font-bold text-blue-500">Projects</h3>

              <p>10+ Completed</p>
            </div>

            <div>
              <h3 className="font-bold text-blue-500">Location</h3>

              <p>India</p>
            </div>

            <div>
              <h3 className="font-bold text-blue-500">Availability</h3>

              <p>Open to Work</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
