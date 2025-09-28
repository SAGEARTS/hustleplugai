async function handler({
  hustleStyle,
  location,
  areaType,
  budget,
  businessType,
  resources,
  skills,
}) {
  const schema = {
    name: "hustle_plan",
    schema: {
      type: "object",
      properties: {
        brandName: { type: "string" },
        brandingIdeas: {
          type: "array",
          items: { type: "string" },
        },
        weekPlan: {
          type: "array",
          items: { type: "string" },
        },
        startupCosts: {
          type: "array",
          items: {
            type: "object",
            properties: {
              item: { type: "string" },
              amount: { type: "string" },
            },
            required: ["item", "amount"],
            additionalProperties: false,
          },
        },
        totalStartupCost: { type: "string" },
        potentialEarnings: {
          type: "object",
          properties: {
            min: { type: "number" },
            max: { type: "number" },
          },
          required: ["min", "max"],
          additionalProperties: false,
        },
        motivation: { type: "string" },
      },
      required: [
        "brandName",
        "brandingIdeas",
        "weekPlan",
        "startupCosts",
        "totalStartupCost",
        "potentialEarnings",
        "motivation",
      ],
      additionalProperties: false,
    },
  };

  // Create different prompts based on hustle style
  let stylePrompt = "";
  let approachInstructions = "";

  if (hustleStyle === "Street Smart") {
    stylePrompt =
      "Focus on STREET SMART approach - quick money moves, casual language, immediate cash flow opportunities.";
    approachInstructions = `
- Use casual, relatable language throughout
- Focus on daily repeatable actions that generate quick cash
- Prioritize immediate income over long-term business building
- Suggest simple, low-barrier entry opportunities
- Include street-level marketing tactics (word of mouth, community networks)
- Keep branding simple and approachable
- Focus on cash transactions and immediate payment methods
- Suggest hustles that can start TODAY with minimal setup`;
  } else if (hustleStyle === "Corporate Smart") {
    stylePrompt =
      "Focus on CORPORATE SMART approach - professional business setup, formal structure, long-term growth strategy.";
    approachInstructions = `
- Use professional business language
- Include proper business setup steps (registration, banking, etc.)
- Focus on branding, marketing strategy, and business development
- Suggest formal business structures and processes
- Include digital marketing and professional platforms
- Plan for scalability and long-term growth
- Consider business partnerships and formal networking
- Include professional development and skill building`;
  } else if (hustleStyle === "Both") {
    stylePrompt =
      "Focus on BALANCED approach - mix quick daily actions with business building, balance immediate income with long-term growth.";
    approachInstructions = `
- Balance immediate cash flow with business development
- Include both quick wins and long-term strategies
- Mix casual and professional approaches as appropriate
- Start with simple tactics but build toward more formal structure
- Include both street-level and digital marketing
- Plan for immediate income while building for the future
- Combine community networks with professional platforms
- Balance simplicity with growth potential`;
  }

  const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: [
        {
          role: "system",
          content: `You are HustlePlug, a South African side hustle expert. Create realistic, actionable business plans tailored to South African market conditions, local opportunities, and economic realities. Consider local regulations, popular platforms, and cultural context.

${stylePrompt}

${approachInstructions}`,
        },
        {
          role: "user",
          content: `Create a detailed South African side hustle plan based on:

Hustle Style: ${hustleStyle}
Location: ${location}
Area Type: ${areaType}
Available Budget: ${budget}
Business Type Preferences: ${businessType.join(", ")}
Available Resources: ${resources}
Skills & Interests: ${skills}

Requirements:
1. Brand name should be catchy and relevant to South African market
2. Provide 3-4 specific branding ideas (logo concepts, color schemes, taglines)
3. Create a realistic 7-day action plan with specific daily tasks
4. Provide detailed startup cost breakdown with realistic South African prices
5. Calculate potential monthly earnings based on local market rates
6. Consider the specific area type and location for opportunities
7. Match the business type preferences with their skills and budget
8. Include specific South African platforms, apps, and resources
9. Consider local regulations and requirements
10. Make it actionable and realistic for their budget level

IMPORTANT: Tailor the entire response to match the ${hustleStyle} approach as specified in the system instructions.

Focus on practical steps they can take immediately with their available resources and budget.`,
        },
      ],
      json_schema: schema,
    }),
  });

  if (!response.ok) {
    throw new Error(`ChatGPT API error: ${response.status}`);
  }

  const data = await response.json();
  const plan = JSON.parse(data.choices[0].message.content);

  return {
    ...plan,
    hashtags:
      "#HustlePlug #SouthAfricanHustle #StartupSA #EntrepreneurshipAfrica",
  };
}
export async function POST(request) {
  return handler(await request.json());
}