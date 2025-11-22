# Modern Personal Portfolio

A high-performance, visually stunning personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases my technical skills, featured projects, and includes an integrated AI-powered chatbot assistant.

![Portfolio Preview](https://via.placeholder.com/1200x630/1a2332/ffffff?text=Portfolio+Preview)

## 🚀 Features

-   **Modern & Responsive Design**: Built with a mobile-first approach using Tailwind CSS, featuring a sleek dark theme and glassmorphism effects.
-   **Interactive UI**: Smooth animations and transitions powered by **Framer Motion** and **GSAP**.
-   **AI-Powered Chatbot**: Integrated intelligent assistant using Google's Generative AI to answer visitor queries in real-time.
-   **Dynamic Project Showcase**: Highlighted projects with modern card designs and detailed tech stack information.
-   **Contact Form**: Fully functional contact form with email integration (via Nodemailer).
-   **Performance Optimized**: Fast loading times and SEO-friendly structure using Next.js best practices.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap)
-   **AI Integration**: [Google Generative AI SDK](https://ai.google.dev/)
-   **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
-   **Email**: [Nodemailer](https://nodemailer.com/)

## 📦 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/Ctrl-kurth/Portfolio.git
    cd Portfolio
    ```

2.  **Install dependencies**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Environment Variables**

    Create a `.env.local` file in the root directory and add the necessary API keys:

    ```env
    # Google Gemini API Key for Chatbot
    NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

    # Email Configuration (if using Nodemailer)
    EMAIL_USER=your_email@example.com
    EMAIL_PASS=your_email_password
    ```

4.  **Run the development server**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
Portfolio/
├── app/                # Next.js App Router directory
│   ├── components/     # Reusable React components (Navbar, Projects, Contact, etc.)
│   ├── globals.css     # Global styles and Tailwind directives
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── public/             # Static assets (images, icons)
├── .env.local          # Environment variables (not committed)
├── next.config.ts      # Next.js configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── package.json        # Project dependencies and scripts
```

## 🤝 Contributing

Contributions are welcome! If you have any suggestions or improvements, please create a pull request or open an issue.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Connect with me:**
[GitHub](https://github.com/Ctrl-kurth)
