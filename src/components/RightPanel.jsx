import React, { useMemo, useState,useRef } from "react";
import ActivityModal from "./ActivityModal";

export default function RightPanel({ loading, error, weather, activities }) {
  const [selected, setSelected] = useState(null);
  const modal = useRef();

  const openCartModal = (a) => {
    setSelected(a);
    modal?.current?.open();
  };

  const closeCartModal = () => {
    setSelected(null);
    modal?.current?.close();
  };

  const currentTemp =
    weather?.temperature?.metric === "CELCIUS"
      ? weather?.temperature?.temp
      : fahrenheitToCelsius(weather?.temperature?.temp) ?? null;
  const weatherDesc =
    weather?.weatherInfo.filter((info) => {
      if (info.minTemp <= currentTemp && info.maxTemp >= currentTemp) {
        return info;
      } else if (currentTemp < info.maxTemp && info.minTemp == null) {
        return info;
      } else if (currentTemp > info.minTemp && info.maxTemp == null) {
        return info;
      }
    })[0].description || "";
  function fahrenheitToCelsius(f) {
    return Math.round(((f - 32) * 5) / 9);
  }

  const { suitable, notSuitable } = useMemo(() => {
    const tempSuitable = [];
    const tempNotSuitable = [];
    activities.length &&
      activities?.forEach((act) => {
        const min = act.minTemp;
        const max = act.maxTemp;
        if (min == null || max == null) {
          tempSuitable.push(act);
          return;
        }
        if (currentTemp == null) {
          tempNotSuitable.push(act);
          return;
        }
        if (currentTemp >= min && currentTemp <= max) tempSuitable.push(act);
        else tempNotSuitable.push(act);
      });
    return { suitable: tempSuitable, notSuitable: tempNotSuitable };
  }, [activities, currentTemp]);

  return (
    <main className="right-panel">
      <section className="weather-block">
        {loading && <p>Loading weather...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && weather && (
          <div>
            <div className="temp">{currentTemp}°C</div>
            <div className="desc">{weatherDesc || "No description"}</div>
          </div>
        )}
      </section>

      <section className="activities">
        <h2>Activities suitable for current temperature</h2>
        <ul className="activity-list">
          {suitable.map((item) => (
            <li
              key={item.id}
              className="activity-item"
              onClick={() => openCartModal(item)}
              tabIndex={0}
              role="button"
            >
              <img src={item.mainImageUrl} alt="" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.shortDescription}</p>
              </div>
            </li>
          ))}
          {suitable.length === 0 && (
            <li className="empty">No activities for this temperature.</li>
          )}
        </ul>

        <h2>Activities not suitable for current temperature</h2>
        <ul className="activity-list muted">
          {notSuitable.map((item) => (
            <li
              key={item.id}
              className="activity-item"
              onClick={() => openCartModal(item)}
              tabIndex={0}
              role="button"
            >
              <img src={item.mainImageUrl} alt="" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.shortDescription}</p>
              </div>
            </li>
          ))}
          {notSuitable.length === 0 && (
            <li className="empty">All activities are suitable.</li>
          )}
        </ul>
      </section>

      <ActivityModal
        ref={modal}
        activity={selected}
        closeModal={closeCartModal}
      />
    </main>
  );
}
