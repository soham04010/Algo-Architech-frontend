📝 Frontend README: Commodity Dashboard Interface (Next.js)
This document covers the Next.js application that renders the user interface, chart, and data table for the internship assignment. This component fulfills the optional bonus requirement.

🎯Project Overview
This is the fully interactive dashboard. Its main job is to fetch data from the local Django API and present it visually, meticulously following the provided Figma design. The application demonstrates a complete, modern stack where the frontend and backend are cleanly separated.

🚀Technical Choices
I used Next.js (App Router) for a modern, server-rendered approach, ensuring fast page loads. Styling was accomplished using Tailwind CSS for efficiency. The key data visualization tool is ApexCharts.

⚙️Key Implementation Details
1) Data Consumption: Data fetching is done in the main server component (app/page.tsx). This is a key Next.js feature that improves performance by fetching data before the page is rendered to the client. The application accesses the Django backend at http://127.0.0.1:8000/api/commodities/.

2) Figma Visual Fidelity:

The structure was built to match the Figma layout: a top navigation bar, a metrics summary section, the main chart area, and a final data table.

The Users/Brokers Table was created using static (dummy) data to replicate the exact look and column structure requested by the design, as the commodity API doesn't provide this user-specific data.

3) Charting: The CommodityChart component uses dynamic client-side rendering because ApexCharts requires browser DOM access. I applied specific styling overrides via global CSS to ensure the chart's tooltips display black text, maintaining readability and professional design standards.

🎨How to Run
Ensure the Django Backend is running first.

Clone this repository and run npm install.

Start the development server with npm run dev. The dashboard will open at http://localhost:3000.
