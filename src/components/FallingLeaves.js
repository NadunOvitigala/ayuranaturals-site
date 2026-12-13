import "./FallingLeaves.css";

const LEAVES = Array.from({ length: 12 }, (_, index) => index);

export default function FallingLeaves() {
  return (
    <div className="canopy" aria-hidden="true">
      {LEAVES.map((index) => (
        <span className="leaf" key={index} />
      ))}
    </div>
  );
}
