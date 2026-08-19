// Skills.jsx
function Skills() {
  // تعريف المهارات ونسبة إتقان كل واحدة
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "PHP", level: 70 },
    { name: "MySQL", level: 70 },
  ];

  return (
    <div className="min-h-screen bg-white px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Compétences
      </h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {skills.map((skill, index) => (
          // استخدام index كـ key آمن هنا لأن المصفوفة ثابتة
          <div key={index}>
            {/* عنوان المهارة ونسبة الإنجاز */}
            <div className="flex justify-between mb-1">
              <span className="text-gray-700 font-medium">{skill.name}</span>
              <span className="text-gray-600 font-semibold">{skill.level}%</span>
            </div>
            
            {/* شريط التقدم (Progress Bar) */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                // استخدام transition-all يضمن حركة سلسة عند تحميل المكون
                className="bg-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                style={{ width: '${skill.level}%'}}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;