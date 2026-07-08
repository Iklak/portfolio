function FeaturesCard({ icon, title, description }) {
  return (
    <div className="bg-gray-900 p-8 rounded-2xl text-center hover:bg-gray-800 hover:-translate-y-2 transition-all duration-300 shadow-lg">
      <div className="text-5xl text-blue-500 flex justify-center mb-6">
        {icon}
      </div>

      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <p className="text-gray-400">{description}</p>
    </div>
  );
}

export default FeaturesCard;
