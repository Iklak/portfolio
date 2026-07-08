import Button from "./Button";

function Contact() {
  return (
    <section id="contact" className="bg-gray-950 text-white py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-12">Contact Me</h2>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Iklakh Hussain"
            className="w-full p-4 rounded-xl bg-gray-900 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-gray-900 outline-none"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-gray-900 outline-none"
          />

          <Button text="Send Message" color="bg-blue-600" />
        </form>
      </div>
    </section>
  );
}

export default Contact;
