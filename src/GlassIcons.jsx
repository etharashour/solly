import './GlassIcons.css';

const gradientMapping = {
  blue: 'linear-gradient(hsla(223, 64%, 74%, 1.00), hsla(208, 41%, 35%, 1.00))',
  purple: 'linear-gradient(hsla(283, 36%, 64%, 1.00), hsla(267, 27%, 41%, 1.00))',
  red: 'linear-gradient(hsla(3, 40%, 67%, 1.00), hsla(348, 55%, 60%, 1.00))',
 
};

const GlassIcons = ({ items, className }) => {
  const getBackgroundStyle = color => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] };
    }
    return { background: color };
  };

  return (
    <div className={`icon-btns ${className || ''}`}>
      {items.map((item, index) => (
        <button key={index} className={`icon-btn ${item.customClass || ''}`} aria-label={item.label} type="button">
          <span className="icon-btn__back" style={getBackgroundStyle(item.color)}></span>
          <span className="icon-btn__front">
            <span className="icon-btn__icon" aria-hidden="true">
              {item.icon}
            </span>
          </span>
          <span className="icon-btn__label">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default GlassIcons;
