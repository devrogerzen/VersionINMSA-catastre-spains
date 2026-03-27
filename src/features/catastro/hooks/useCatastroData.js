import { useState, useEffect } from "react";
import { mergeData } from "../utils/mergeData";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useCatastroData = () => {
  const [mergedData, setMergedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/api/data`);
        const json = await res.json();
        setMergedData(mergeData(json));
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { mergedData, loading, error };
};
