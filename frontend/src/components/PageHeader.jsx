function PageHeader({ title, description, actions }) {
  return (
    <div className="page-header">
      <div>
        <p className="eyebrow">Operations</p>
        <h2>{title}</h2>
        <p className="muted">{description}</p>
      </div>
      {actions ? <div className="page-actions">{actions}</div> : null}
    </div>
  );
}

export default PageHeader;
