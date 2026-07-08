function Skills() {
  const skills = [
    { name: "HTML", value: 95 },
    { name: "CSS", value: 90 },
    { name: "JavaScript", value: 90 },
    { name: "React", value: 90 },
    { name: "Tailwind CSS", value: 90 },
    { name: "Node.js", value: 80 },
    { name: "Express.js", value: 80 },
    { name: "MongoDB", value: 75 },
  ];

  return (
    <section id="skills" className="bg-black text-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-14">My Skills</h2>

        {skills.map((skill) => (
          <div key={skill.name} className="mb-8">
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>

              <span>{skill.value}%</span>
            </div>

            <div className="bg-gray-800 h-3 rounded-full">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${skill.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
