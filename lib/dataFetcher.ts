// frontend-dashboard/lib/dataFetcher.ts

const DJANGO_API_URL = "http://127.0.0.1:8000/api/commodities/";

export interface CommodityData {
    date: string;
    price: number;
}

// Function to fetch data from your local Django API
export async function getChartData(): Promise<CommodityData[]> {
  try {
    // Set cache: 'no-store' to ensure data is fetched on every request during development
    const response = await fetch(DJANGO_API_URL, { cache: 'no-store' }); 

    if (!response.ok) {
        console.error("Django API Fetch Failed:", response.status);
        throw new Error(`Failed to fetch data from backend. Status: ${response.status}`);
    }

    return response.json();

  } catch (error) {
    console.error("Fetch failed (Is Django running?):", error);
    return []; // Return empty array on failure
  }
}