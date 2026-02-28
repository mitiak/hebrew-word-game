export default function Layout({ children, currentPageName }) {
  return (
    <div style={{ margin: 0, padding: 0, minHeight: "100dvh", direction: "rtl" }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        @media (max-width: 480px) {
          .text-5xl { font-size: 2.5rem !important; }
          .text-7xl { font-size: 3.5rem !important; }
        }
      `}</style>
      {children}
    </div>
  );
}