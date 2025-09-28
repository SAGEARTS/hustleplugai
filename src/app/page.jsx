"use client";
import React from "react";

function MainComponent() {
  const [formData, setFormData] = useState({
    hustleStyle: "",
    location: "",
    areaType: "",
    budget: "",
    businessType: [], // Change from "" to []
    resources: "",
    skills: "",
  });
  const [hustlePlan, setHustlePlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSaveOptions, setShowSaveOptions] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "businessType") {
      setFormData((prev) => ({
        ...prev,
        businessType: checked
          ? [...prev.businessType, value]
          : prev.businessType.filter((item) => item !== value),
      }));
    }
  };

  const generateHustlePlan = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (formData.businessType.length === 0) {
      setError("Please select at least one business type that interests you.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/generate-hustle-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to generate hustle plan");
      }

      const plan = await response.json();
      setHustlePlan(plan);
    } catch (err) {
      console.error(err);
      setError("Sorry, couldn't generate your hustle plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyPlanToClipboard = async () => {
    if (!hustlePlan) return;

    const planText = `
🔌 HustlePlug - Your Personalized Hustle Plan

BRAND IDENTITY:
${hustlePlan.brandName}
${hustlePlan.brandingIdeas.map((idea) => `• ${idea}`).join("\n")}

7-DAY ACTION PLAN:
${hustlePlan.weekPlan
  .map((day, index) => `Day ${index + 1}: ${day}`)
  .join("\n")}

STARTUP COST BREAKDOWN:
${hustlePlan.startupCosts
  .map((cost) => `${cost.item}: ${cost.amount}`)
  .join("\n")}
Total Startup Cost: ${hustlePlan.totalStartupCost}

POTENTIAL MONTHLY EARNINGS:
R${hustlePlan.potentialEarnings.min.toLocaleString()} - R${hustlePlan.potentialEarnings.max.toLocaleString()}

MOTIVATION:
${hustlePlan.motivation}

${hustlePlan.hashtags}
    `.trim();

    try {
      await navigator.clipboard.writeText(planText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const savePlanAsPDF = () => {
    if (!hustlePlan) return;

    const printWindow = window.open("", "_blank");
    const planHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>HustlePlug - Your Personalized Hustle Plan</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; color: #1d3557; }
          .header { text-align: center; margin-bottom: 30px; }
          .brand-name { font-size: 24px; font-weight: bold; color: #e63946; margin-bottom: 10px; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 18px; font-weight: bold; color: #457b9d; margin-bottom: 10px; }
          .day-item { margin-bottom: 8px; }
          .cost-item { display: flex; justify-content: space-between; margin-bottom: 5px; }
          .total-cost { font-weight: bold; border-top: 1px solid #ccc; padding-top: 5px; }
          .earnings { font-size: 20px; font-weight: bold; }
          .motivation { background-color: #e63946; color: white; padding: 15px; text-align: center; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔌 HustlePlug</h1>
          <p>Your Personalized Hustle Plan</p>
        </div>
        
        <div class="section">
          <div class="section-title">Your Brand Identity</div>
          <div class="brand-name">${hustlePlan.brandName}</div>
          ${hustlePlan.brandingIdeas
            .map((idea) => `<div>• ${idea}</div>`)
            .join("")}
        </div>

        <div class="section">
          <div class="section-title">Your 7-Day Action Plan</div>
          ${hustlePlan.weekPlan
            .map(
              (day, index) =>
                `<div class="day-item"><strong>Day ${
                  index + 1
                }:</strong> ${day}</div>`
            )
            .join("")}
        </div>

        <div class="section">
          <div class="section-title">Startup Cost Breakdown</div>
          ${hustlePlan.startupCosts
            .map(
              (cost) =>
                `<div class="cost-item"><span>${cost.item}</span><span>${cost.amount}</span></div>`
            )
            .join("")}
          <div class="cost-item total-cost">
            <span>Total Startup Cost</span>
            <span>${hustlePlan.totalStartupCost}</span>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Potential Monthly Earnings</div>
          <div class="earnings">R${hustlePlan.potentialEarnings.min.toLocaleString()} - R${hustlePlan.potentialEarnings.max.toLocaleString()}</div>
        </div>

        <div class="motivation">
          <div style="font-size: 18px; font-weight: bold; margin-bottom: 10px;">${
            hustlePlan.motivation
          }</div>
          <div>${hustlePlan.hashtags}</div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(planHTML);
    printWindow.document.close();
    printWindow.print();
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
              What's your hustle style?
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="hustleStyle"
                  value="Street Smart"
                  checked={formData.hustleStyle === "Street Smart"}
                  onChange={handleInputChange}
                  className="mr-2"
                  required
                />
                <span className="text-[#1d3557]">
                  Street Smart (Quick money moves, casual approach)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="hustleStyle"
                  value="Corporate Smart"
                  checked={formData.hustleStyle === "Corporate Smart"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  Corporate Smart (Professional business approach)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="hustleStyle"
                  value="Both"
                  checked={formData.hustleStyle === "Both"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  Both (Mix of street and business strategies)
                </span>
              </label>
            </div>
          </div>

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
              What type of area are you in?
            </label>
            <select
              name="areaType"
              value={formData.areaType}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d]"
              required
            >
              <option value="">Select area type</option>
              <option value="Township">Township</option>
              <option value="Suburb">Suburb</option>
              <option value="City center">City center</option>
              <option value="Rural area">Rural area</option>
              <option value="Industrial area">Industrial area</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What's your available budget to start?
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="budget"
                  value="R0"
                  checked={formData.budget === "R0"}
                  onChange={handleInputChange}
                  className="mr-2"
                  required
                />
                <span className="text-[#1d3557]">R0 (No money to invest)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="budget"
                  value="R0-500"
                  checked={formData.budget === "R0-500"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  R0-500 (Bootstrap budget)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="budget"
                  value="R500-2000"
                  checked={formData.budget === "R500-2000"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  R500-2,000 (Starter budget)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="budget"
                  value="R2000-5000"
                  checked={formData.budget === "R2000-5000"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  R2,000-5,000 (Growth budget)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="budget"
                  value="R5000+"
                  checked={formData.budget === "R5000+"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  R5,000+ (Investment ready)
                </span>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What type of business interests you? (Select all that apply)
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="businessType"
                  value="Physical products"
                  checked={formData.businessType.includes("Physical products")}
                  onChange={handleCheckboxChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  Physical products (selling tangible items)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="businessType"
                  value="Services"
                  checked={formData.businessType.includes("Services")}
                  onChange={handleCheckboxChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  Services (offering your skills/time)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="businessType"
                  value="Digital products"
                  checked={formData.businessType.includes("Digital products")}
                  onChange={handleCheckboxChange}
                  className="mr-2"
                />
                <span className="text-[#1d3557]">
                  Digital products (online courses, designs, etc.)
                </span>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What resources do you have available?
            </label>
            <textarea
              name="resources"
              value={formData.resources}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d] h-32"
              placeholder="List what you have access to (Phone? Data? Oven? Car? TikTok following?)"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-[#1d3557] font-semibold mb-2 font-poppins">
              What are you good at or interested in? (Also mention what you
              DON'T want - like formal business stuff, complicated setups, etc.)
            </label>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              className="w-full p-3 border border-[#a8dadc] rounded-lg focus:outline-none focus:border-[#457b9d] h-32"
              placeholder="Tell us about your skills, talents, and interests"
              required
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#e63946] text-white py-3 rounded-lg font-bold hover:bg-[#e63946]/90 transition-colors font-ubuntu disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating Your Hustle Plan...
              </span>
            ) : (
              "Generate My Hustle Plan"
            )}
          </button>
        </form>

        {hustlePlan && (
          <div className="bg-white rounded-xl shadow-lg p-6 animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#1d3557] font-ubuntu">
                Your Personalized Hustle Plan
              </h2>
              <div className="relative">
                <button
                  onClick={() => setShowSaveOptions(!showSaveOptions)}
                  className="bg-[#457b9d] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#457b9d]/90 transition-colors"
                >
                  Save Plan
                </button>
                {showSaveOptions && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    <button
                      onClick={copyPlanToClipboard}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center"
                    >
                      <i className="fas fa-copy mr-2"></i>
                      {copySuccess ? "Copied!" : "Copy to Clipboard"}
                    </button>
                    <button
                      onClick={savePlanAsPDF}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center border-t"
                    >
                      <i className="fas fa-file-pdf mr-2"></i>
                      Save as PDF
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-3 font-poppins">
                Your Brand Identity
              </h3>
              <div className="bg-[#f1faee] p-4 rounded-lg">
                <p className="text-2xl font-bold text-[#1d3557] mb-2">
                  {hustlePlan.brandName}
                </p>
                <div className="space-y-2">
                  {hustlePlan.brandingIdeas.map((idea, index) => (
                    <p key={index} className="text-[#457b9d]">
                      • {idea}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-3 font-poppins">
                Your 7-Day Action Plan
              </h3>
              <div className="grid gap-3">
                {hustlePlan.weekPlan.map((day, index) => (
                  <div
                    key={index}
                    className="bg-[#f1faee] p-4 rounded-lg flex items-start"
                  >
                    <div className="bg-[#457b9d] text-white px-3 py-1 rounded mr-3">
                      Day {index + 1}
                    </div>
                    <p className="text-[#1d3557]">{day}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-3 font-poppins">
                Startup Cost Breakdown
              </h3>
              <div className="bg-[#f1faee] p-4 rounded-lg">
                <div className="space-y-2">
                  {hustlePlan.startupCosts.map((cost, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center"
                    >
                      <span className="text-[#1d3557]">{cost.item}</span>
                      <span className="font-semibold text-[#457b9d]">
                        {cost.amount}
                      </span>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-[#1d3557]">Total Startup Cost</span>
                      <span className="text-[#e63946]">
                        {hustlePlan.totalStartupCost}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#457b9d] mb-3 font-poppins">
                Potential Monthly Earnings
              </h3>
              <div className="bg-[#f1faee] p-4 rounded-lg">
                <p className="text-2xl font-bold text-[#1d3557]">
                  R{hustlePlan.potentialEarnings.min.toLocaleString()} - R
                  {hustlePlan.potentialEarnings.max.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="text-center mt-8 bg-[#e63946] text-white p-6 rounded-lg">
              <p className="text-xl font-bold mb-3 font-ubuntu">
                {hustlePlan.motivation}
              </p>
              <p className="text-sm opacity-90">{hustlePlan.hashtags}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainComponent;