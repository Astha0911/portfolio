const Tag = ({ label, icon: Icon, className = "" }) => (
  <span className={`glass-tag ${className}`.trim()}>
    {Icon ? <Icon aria-hidden="true" /> : null}
    {label}
  </span>
);

export default Tag;
