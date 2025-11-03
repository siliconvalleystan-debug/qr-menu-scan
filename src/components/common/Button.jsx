const Button = ({ children, className = '', variant = 'default', ...props }) => {
  return (
    <button className={`button button--${variant} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;

