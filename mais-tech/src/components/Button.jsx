const Button = ({
  label,
  icon,
  textColor,
  backgroundColor,
  borderColor,
  fullWidth,
}) => {
  return (
    <button
      className={`flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none
    ${
      backgroundColor
        ? `${backgroundColor} ${textColor} ${borderColor}`
        : "bg-coral-blue text-white border-coral-blue"
    } rounded-md ${
        fullWidth && "w-full "
      } transform transition-transform duration-300 hover:scale-110`}
    >
      {label}

      {icon && icon}
    </button>
  );
};

export default Button;
