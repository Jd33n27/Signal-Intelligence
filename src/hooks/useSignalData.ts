import { useState, useEffect } from "react";

// This defines the "shape" of the data we expect to get from the Go backend.
// It ensures our React code knows what properties are available.
export interface SignalData {
  strength_dbm: number;
  quality_score: number;
  bandwidth_mbps: number;
  frequency_ghz: number;
  timestamp: string;
}

// useSignalData is a "Custom Hook".
// It's a reusable package of logic that manages fetching and storing signal data.
export function useSignalData() {
  // --- State Variables (Memory for this hook) ---
  // 'data' holds an array of all past readings to draw the chart.
  const [data, setData] = useState<SignalData[]>([]);
  // 'current' holds only the very latest reading for the big numbered cards.
  const [current, setCurrent] = useState<SignalData | null>(null);
  // 'error' holds any error messages if the backend goes offline.
  const [error, setError] = useState<string | null>(null);

  // useEffect runs this code automatically when a component first uses this hook.
  useEffect(() => {
    // This is the actual function that talks to the Go server.
    const fetchData = async () => {
      try {
        // Step 1: Ask the Go backend for data.
        const response = await fetch(
          "https://basic-signal-simulator.onrender.com/signal",
        );
        if (!response.ok) throw new Error("Backend unreachable");

        // Step 2: Convert the JSON response into a JavaScript object.
        const json = await response.json();

        // Step 3: Update our React state with the new data.
        setCurrent(json); // Update the "current" snapshot.

        setData((prev) => {
          // Add the new data point to the end of our history array.
          const newData = [...prev, json];
          // Keep only the last 30 items so the chart doesn't get too crowded.
          if (newData.length > 30) return newData.slice(1);
          return newData;
        });

        // Clear any old errors if the connection is successful again.
        setError(null);
      } catch {
        // If the fetch fails (e.g., server is down), set the error state.
        setError("Failed to connect to signal source");
      }
    };

    // Run the fetch function immediately so we don't have to wait 2 seconds for the first data.
    fetchData();

    // Set up the recurring "loop" to fetch new data every 2000ms (2 seconds).
    const interval = setInterval(fetchData, 2000);

    // The "Cleanup" function.
    // React runs this when the user leaves the page to stop the background timer.
    return () => clearInterval(interval);
  }, []); // The empty array [] means "only set up this timer once when the component loads".

  // Return the state variables so any component using this hook can access them.
  return { data, current, error };
}
