export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080d18",
      color: "white",
      padding: "30px",
      fontFamily: "Arial"
    }}>
      <h1>NAMZ PROXY</h1>
      <p>Residential Proxy Dashboard</p>

      <section style={{
        background: "#151e30",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "25px"
      }}>
        <h2>Dashboard</h2>
        <p>Status: Demo Mode</p>
        <p>Bandwidth: 0 GB</p>
        <p>Active Proxies: 0</p>
      </section>

      <p style={{color: "#8b9bb4", marginTop: "25px"}}>
        Welcome to NAMZ PROXY
      </p>
    </main>
  );
}
