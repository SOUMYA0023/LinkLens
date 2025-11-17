# LinkLens

LinkLens is a web application that analyzes web pages for content summary and safety. It extracts readable content from URLs, generates summaries using AI, and performs safety checks using heuristic analysis.

## Features

- **URL Analysis**: Enter any valid URL to analyze its content
- **Content Extraction**: Extracts readable text from HTML while removing scripts, styles, and other non-content elements
- **AI-Powered Summarization**: Generates concise summaries of web page content
- **Safety Checking**: Analyzes URLs and content for suspicious patterns
- **Responsive Design**: Works on all device sizes with a modern glassmorphism UI
- **Dark/Light Mode**: Supports both dark and light themes
- **Recent Scans**: Stores recent analyses in localStorage

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Shadcn UI** inspired components
- **Lucide React** icons
- **OpenAI API** for text extraction and summarization

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SOUMYA0023/LinkLens.git
   ```

2. Navigate to the project directory:
   ```bash
   cd LinkLens
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000`

## Usage

1. Enter a valid URL in the input field
2. Click "Analyze" to process the URL
3. View the summary, content preview, safety status, and confidence score
4. Use "Re-analyze" to analyze the same URL again
5. Toggle between dark/light mode using the theme switcher

## Project Structure

```
/app
  /page.tsx
  /layout.tsx
  /globals.css
/api
  /analyze/route.ts
/components
  URLForm.tsx
  ResultCard.tsx
  SafetyBadge.tsx
  Loader.tsx
/utils
  extractContent.ts
  safetyCheck.ts
  summarize.ts
```

## How It Works

1. **URL Input**: User enters a URL to analyze
2. **Content Fetching**: The application fetches the HTML content of the URL
3. **Content Extraction**: Removes scripts, styles, and other non-content elements
4. **Safety Analysis**: Checks URL and content for suspicious patterns
5. **AI Summarization**: Sends extracted content to OpenAI API for summarization
6. **Results Display**: Shows summary, preview, safety status, and confidence score

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Soumya Suman Kar - [SOUMYA0023](https://github.com/SOUMYA0023)