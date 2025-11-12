import * as React from "react";

const ArrowDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={4}
    {...props}
  >
    <path d="M12 5v14M19 12l-7 7-7-7" />
  </svg>
);

export default ArrowDownIcon;
