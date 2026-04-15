import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";

export function AdminTemplate({ children, role = "admin" }) {
  return (
    <div className="plan_container">
      <div className="plan_layout">

        <Sidebar role={role} />

        <main className="plan_main">
          <div className="plan_content_wrapper">
            <Header />
            {children}
          </div>
        </main>

      </div>

      <footer className="plan_footer">
        <div className="plan_footer_red"></div>
        <div className="plan_footer_blue">
          <p>Copyright - Qait © 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default AdminTemplate;