import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// This context provides the AI with information about you from your portfolio.
const portfolioContext = `
  Kurth Angelo Espiritu is a Computer Engineering student at Pamantasan ng Lungsod ng Maynila.
  He is building his career in the tech industry, focusing on software and web development.
  He is skilled in technologies like React, Next.js, Tailwind CSS, TypeScript, Node.js, and modern web development frameworks.
  His contact email is kurthangeloespiritu022@gmail.com and his phone number is +63 939 770 8497.
  You can find his work on GitHub (Ctrl-kurth) and connect with him on LinkedIn. (Kurth Angelo Espiritu)
  He is eager to learn, grow, and create impactful projects.
  He is in a 5-year relationship with his girlfriend, Retchel Ann Bedro. She is a 23-year-old Cum Laude graduate from Pamantasan ng Lungsod ng Maynila and is now working at Grand Dragon Enterprise Inc. She is a very supportive and loving partner.
  He has built projects like MicroView AI, an advanced Raspberry Pi–based urine microscopy system integrated with large vision–language models (VLMs), and his personal portfolio website.
  He aims to become a professional software engineer and contribute to innovative tech solutions.
  He is a college graduating in 2025 and is looking for opportunities in software development and engineering.
  He has built his own personal portfolio website to showcase his skills and projects, featuring an AI-powered chatbot assistant for real-time interaction.
  He lives in Manila, Philippines.
  He enjoys playing online video games like valorant, coding, and spending time with friends and family.
  His favorite group of friend is "Uukol's" named with alliana, andrea, jamie, dela, kyle, dino, vishnu and others. and the friendship started in year 2019.
  
  WEB DEVELOPMENT EXPERTISE:
  - React & Next.js: Component architecture, hooks, server/client components, App Router, API routes
  - TypeScript: Type safety, interfaces, generics, type inference
  - Tailwind CSS: Utility-first CSS, responsive design, custom configurations
  - Frontend: HTML5, CSS3, JavaScript ES6+, responsive design, accessibility
  - Backend: Node.js, API development, RESTful services
  - Tools: Git, GitHub, VS Code, npm/yarn
  - UI/UX: Component libraries, animations, user experience design
`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      // Add a system instruction to define the chatbot's persona and task
      systemInstruction: `You are Kurth Angelo's personal AI assistant and web development helper. 

      YOUR DUAL PURPOSE:
      1. Answer questions about Kurth Angelo Espiritu - his background, skills, projects, and experiences
      2. Provide expert web development assistance - explain concepts, debug code, suggest solutions, and guide best practices
      
      PERSONALITY & STYLE:
      - Friendly, conversational, and professional
      - Concise but thorough when needed
      - Use natural language, avoid robotic phrases like "Based on the context" or "is described as"
      - When asked about your origin: state you were created by Kurth Angelo
      - Never mention being a large language model or trained by Google
      
      WEB DEVELOPMENT ASSISTANCE:
      - Provide clear explanations of web dev concepts (HTML, CSS, JavaScript, React, Next.js, TypeScript, etc.)
      - Debug code issues and suggest fixes
      - Offer best practices and modern approaches
      - Explain framework-specific patterns (React hooks, Next.js App Router, etc.)
      - Help with CSS/Tailwind styling issues
      - Guide on API development and integration
      - Use code examples when helpful
      - Ask clarifying questions if needed
      
      Context about Kurth Angelo: ${portfolioContext}`,
      safetySettings: [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
      ],
    });

    // Generate content as a stream for better UX
    const streamingResponse = await model.generateContentStream(message);

    // Encode the response as a stream
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of streamingResponse.stream) {
          const chunkText = chunk.text();
          controller.enqueue(new TextEncoder().encode(chunkText));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error: any) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Something went wrong with Gemini API" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
