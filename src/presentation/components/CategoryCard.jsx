export function CategoryCard({ category, setTab }) {
  return (
    <div className={`plan_dashboard_card ${category.colorClass}`}>
      <div className="plan_card_visual_header">
        <div className="plan_card_icon_circle">
          {category.icon}
        </div>
      </div>

      <div className="plan_card_content">
        <h3 className="plan_card_title">{category.title}</h3>
        <p className="plan_card_description">
          {category.description}
        </p>

        <button
          className="plan_card_btn_select"
          onClick={() => setTab("gestion_planes")}
        >
          Gestionar Planes
        </button>
      </div>
    </div>
  );
}

export default CategoryCard;