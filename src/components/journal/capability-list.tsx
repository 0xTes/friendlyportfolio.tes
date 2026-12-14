import { capabilities } from "@/data/capabilities";

export function CapabilityList() {
  return (
    <ul className="capability-list">
      {capabilities.map((capability, index) => (
        <li key={capability.title}>
          <span className="annotation" aria-hidden="true">0{index + 1}</span>
          <h3>{capability.title}</h3>
          <p>{capability.examples.join(" / ")}</p>
        </li>
      ))}
    </ul>
  );
}