import React from 'react';

interface WhatsAppIconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Sharp geometric 1.5px-stroke WhatsApp icon matching MAKSAB design discipline.
 */
export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({
  className = 'w-4 h-4',
  strokeWidth = 1.5,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="square"
    strokeLinejoin="miter"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.75a9.25 9.25 0 0 0-8.04 13.84L2.75 21.25l4.78-1.18A9.25 9.25 0 1 0 12 2.75Z" />
    <path d="M9.1 8.65c-.22-.5-.46-.51-.67-.52h-.57c-.2 0-.52.08-.8.39-.27.31-1.05 1.03-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.08 3.31 5.14 4.51 2.54.99 3.06.8 3.61.75.55-.05 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.12-.27-.2-.57-.35-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.66-1.63-.92-2.19Z" />
  </svg>
);
