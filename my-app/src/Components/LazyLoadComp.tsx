function LazyLoadComp() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Nội dung Lazy Load</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
        {Array(100)
          .fill(
            " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          )
          .join(" ")}
      </p>
    </div>
  );
}

export default LazyLoadComp;
