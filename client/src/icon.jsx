export function AppLogo({
  size = 24,
  className,
  color = "currentColor",
  textColor = color,
}) {
  return (
    <svg
      className={className}
      width={size * 5}
      height={size * 1.4}
      viewBox="0 0 500 200"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Keyra logo"
      preserveAspectRatio="xMinYMid meet"
    >
      {/* Icon */}
      <path
        d="M100 10
           C70 40, 50 70, 50 110
           C50 155, 80 185, 100 185
           C130 185, 160 155, 160 115
           C160 85, 140 60, 120 45
           C130 70, 115 85, 95 80
           C85 75, 85 55, 100 10 Z"
        fill={color}
      />

      {/* Text */}
      <text
        x="190"
        y="140"
        fontSize="140"
        fontWeight="800"
        fontFamily="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
        fill={textColor}
        letterSpacing="1"
      >
        Keyra
      </text>
    </svg>
  );
}

export function ArrowIcon({ size = 24, className, color = "black" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      viewBox="0 -960 960 960"
      width={size}
      fill={color}
    >
      <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
    </svg>
  );
}

export function ShildLock({ size = 24, className, color = "black" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      viewBox="0 -960 960 960"
      width={size}
      fill={color}
    >
      <path d="M480-80q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Zm-80 160h160q17 0 28.5-11.5T600-360v-120q0-17-11.5-28.5T560-520v-40q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560v40q-17 0-28.5 11.5T360-480v120q0 17 11.5 28.5T400-320Zm40-200v-40q0-17 11.5-28.5T480-600q17 0 28.5 11.5T520-560v40h-80Z" />
    </svg>
  );
}

export function Mail({ size = 24, className, color = "#e3e3e3" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      viewBox="0 -960 960 960"
      width={size}
      fill={color}
    >
      <path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" />
    </svg>
  );
}

export function Person({ size = 24, className, color = "#e3e3e3" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      viewBox="0 -960 960 960"
      width={size}
      fill={color}
    >
      <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" />
    </svg>
  );
}
