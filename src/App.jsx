import React, { useEffect, useState } from "react";
import { getWeather, getActivities } from "./services/api";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function getInitialData() {
      setLoading(true);
      try {
        const weather = await getWeather();
        const activities = await getActivities();
        if (mounted) {
          setWeather(weather);
          setActivities(activities.activities || []);
        }
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getInitialData();
    return () => (mounted = false);
  }, []);

  return (
    <div className="app-root">
      <div className="container">
        <LeftPanel />
        <RightPanel
          loading={loading}
          error={error}
          weather={weather}
          activities={activities}
        />
      </div>
    </div>
  );
}
