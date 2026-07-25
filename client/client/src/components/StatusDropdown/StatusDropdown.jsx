import { useState } from "react";
import "./StatusDropdown.css";
import { FaChevronDown } from "react-icons/fa";

function StatusDropdown({ value, onChange  , role = "user"}) {
  const [open, setOpen] = useState(false);

 const userOptions = [
  {
    value: "reopened",
    label: "Reopen",
    color: "#ef4444",
  },
  {
    value: "closed",
    label: "Close",
    color: "#16a34a",
  },
];

const adminOptions = [
  {
    value: "inprogress",
    label: "In Progress",
    color: "#f59e0b",
  },
  {
    value: "resolved",
    label: "Resolved",
    color: "#22c55e",
  },
];

const options =
  role === "admin"
    ? adminOptions
    : userOptions;
  const current = options[0];

  return (
    <div className="status-dropdown">
      <button
        className="status-trigger"
        onClick={() => setOpen(!open)}
        type="button"
      >
        <div className="status-left">
          <span
            className="status-dot"
            style={{
              background: current.color,
            }}
          />

          <span>{current.label}</span>
        </div>

        <FaChevronDown className={`arrow ${open ? "rotate" : ""}`} />
      </button>

      {open && (
        <div className="status-menu">
          {options.map((item) => (
            <div
              key={item.value}
              className={`status-item ${item.value === value ? "active" : ""}`}
              onClick={() => {
                onChange(item.value);
                setOpen(false);
              }}
            >
              <span
                className="status-dot"
                style={{
                  background: item.color,
                }}
              />

              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StatusDropdown;
