import { useState } from "react";

export default function Dropdown({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b">

      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-3 text-left font-medium"
      >
        {title}
        <span className="text-primary text-lg">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="pb-4 pl-2">
          {children}
        </div>
      )}
    </div>
  );
}