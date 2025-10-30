import React, { useState } from "react";
export default function LeftPanel() {
  const [open, setOpen] = useState(false);
  return (
    <aside className="left-panel">
      <div className="brand">
        <img src = "https://dtnl-frontend-case.vercel.app/logo/dept.svg"/>
      </div>
      <h1 className="title">DEPT® Weather Planner</h1>
      <p className="lead">
        Plan your day with activities tailored to the weather.
      </p>
      {open && (
        <p className="extra">
          This is the extended paragraph. Add more context about the product,
          the mission, or instructions for the user. The second paragraph
          appears when "Read more" is clicked.
        </p>
      )}
      <button
        className="read-more"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        {open ? "Read less" : "Read more"}
      </button>
    </aside>
  );
}
