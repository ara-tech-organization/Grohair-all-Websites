import "./Loader.css";

// Shown while a lazily-loaded route chunk is downloading. Sized to roughly the
// height of a page body so the header and footer do not jump when it swaps out.
export default function Loader() {
  return (
    <div className="gl-loader" role="status" aria-live="polite">
      <span className="gl-spinner" aria-hidden="true" />
      <span className="gl-loader-text">Loading&hellip;</span>
    </div>
  );
}
