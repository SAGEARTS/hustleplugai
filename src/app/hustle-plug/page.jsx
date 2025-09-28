"use client";
import React from "react";

function MainComponent() {
  const [formData, setFormData] = useState({
    location: "",
    resources: "",
    skills: "",
  });
  const [hustlePlan, setHustlePlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateHustlePlan = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const plan = {
      brandName: `${formData.skills.split(" ")[0]}Hub`,
      weekPlan: [
        "Day 1: Market Research & Competition Analysis",
        "Day 2: Brand Identity Development",
        "Day 3: Social Media Setup",
        "Day 4: Initial Product/Service Setup",
        "Day 5: Marketing Strategy Creation",
        "Day 6: Network Building",
        "Day 7: Launch Preparation",
      ],
      earnings: `R${Math.floor(
        Math.random() * (5000 - 2000) + 2000
      )} - R${Math.floor(Math.random() * (15000 - 5000) + 5000)} per month`,
      motivation: "Your hustle journey starts now! 🚀",
      hashtags:
        "#HustlePlug #SouthAfricanHustle #StartupSA #EntrepreneurshipAfrica",
    };

    setTimeout(() => {
      setHustlePlan(plan);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-[#e63946] font-ubuntu mb-4">
            HustlePlug 🔌
          </h1>
          <p className="text-xl text-[#457b9d] font-poppins">
            Your Personal Side Hustle Generator for South Africa
          </p>
        </header>

        <form
          onSubmit={generateHustlePlan}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              Where in South Africa are you located?
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d]"
              placeholder="e.g., Cape Town, Johannesburg, Durban"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What resources do you have available? (time, money, equipment)
            </label>
            <textarea
              name="resources"
              value={formData.resources}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d] h-32"
              placeholder="e.g., 4 hours daily, R2000 startup capital, laptop"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What skills or talents do you have?
            </label>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d] h-32"
              placeholder="e.g., photography, writing, social media management"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#e63946] text-white py-3 rounded-lg font-bold hover:bg-[#e63946]/90 transition-colors font-ubuntu"
            disabled={isLoading}
          >
            {isLoading
              ? "Generating Your Hustle Plan..."
              : "Generate My Hustle Plan"}
          </button>
        </form>

        {hustlePlan && (
          <div className="bg-white rounded-xl shadow-lg p-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-[#1d3557] mb-6 font-ubuntu">
              Your Personalized Hustle Plan
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-2 font-poppins">
                Brand Identity
              </h3>
              <p className="text-[#1d3557]">{hustlePlan.brandName}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-2 font-poppins">
                7-Day Action Plan
              </h3>
              <ul className="list-disc pl-5 text-[#1d3557]">
                {hustlePlan.weekPlan.map((day, index) => (
                  <li key={index} className="mb-2">
                    {day}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-2 font-poppins">
                Potential Earnings
              </h3>
              <p className="text-[#1d3557]">{hustlePlan.earnings}</p>
            </div>

            <div className="text-center mt-8">
              <p className="text-xl font-bold text-[#e63946] mb-2 font-ubuntu">
                {hustlePlan.motivation}
              </p>
              <p className="text-[#457b9d]">{hustlePlan.hashtags}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainComponent;