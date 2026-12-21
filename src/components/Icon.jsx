import React from 'react';

/**
 * Lightweight inline SVG icon component replacing Google Material Symbols font
 * so icons render instantaneously on first paint without text/ligature flash (FOUT).
 */
export default function Icon({ name, size, className = '', style = {}, filled = false }) {
  const numericSize =
    size ||
    (style?.fontSize
      ? typeof style.fontSize === 'number'
        ? style.fontSize
        : parseInt(style.fontSize, 10) || 18
      : 18);

  const svgProps = {
    width: '1em',
    height: '1em',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `kaira-svg-icon ${className}`.trim(),
    style: {
      fontSize: `${numericSize}px`,
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    },
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'menu':
      return (
        <svg {...svgProps}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...svgProps}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'search':
      return (
        <svg {...svgProps}>
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case 'expand_more':
      return (
        <svg {...svgProps}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      );
    case 'chevron_left':
      return (
        <svg {...svgProps}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      );
    case 'chevron_right':
      return (
        <svg {...svgProps}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      );
    case 'arrow_back':
      return (
        <svg {...svgProps}>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      );
    case 'arrow_forward':
      return (
        <svg {...svgProps}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'north_east':
      return (
        <svg {...svgProps}>
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      );
    case 'open_in_new':
      return (
        <svg {...svgProps}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    case 'delete':
    case 'delete_outline':
      return (
        <svg {...svgProps}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      );
    case 'add':
      return (
        <svg {...svgProps}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case 'remove':
      return (
        <svg {...svgProps}>
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case 'visibility':
      return (
        <svg {...svgProps}>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'play_arrow':
      return (
        <svg {...svgProps} fill="currentColor" stroke="none">
          <polygon points="7 4 20 12 7 20 7 4" />
        </svg>
      );
    case 'my_location':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'near_me':
      return (
        <svg {...svgProps}>
          <polygon points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
      );
    case 'schedule':
    case 'timer':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case 'verified':
    case 'check_circle':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="8.5 12.5 11 15 15.5 9.5" />
        </svg>
      );
    case 'water_drop':
      return (
        <svg {...svgProps}>
          <path d="M12 2.7l5.6 6.7a7.5 7.5 0 1 1-11.2 0L12 2.7z" />
        </svg>
      );
    case 'air':
      return (
        <svg {...svgProps}>
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
          <path d="M17.7 7.7A2.5 2.5 0 1 1 19 12H2" />
        </svg>
      );
    case 'science':
      return (
        <svg {...svgProps}>
          <path d="M9 3h6" />
          <path d="M10 3v5.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 8.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case 'savings':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.2-.5-2.7-1.5" />
          <line x1="12" y1="6.5" x2="12" y2="17.5" />
        </svg>
      );
    case 'eco':
    case 'nature':
    case 'spa':
      return (
        <svg {...svgProps}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" />
          <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
        </svg>
      );
    case 'local_florist':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 2a3 3 0 0 1 3 3c0 1.5-1 2.7-2 3.4M12 2a3 3 0 0 0-3 3c0 1.5 1 2.7 2 3.4" />
          <path d="M22 12a3 3 0 0 1-3 3c-1.5 0-2.7-1-3.4-2M22 12a3 3 0 0 0-3-3c-1.5 0-2.7 1-3.4 2" />
          <path d="M12 22a3 3 0 0 1-3-3c0-1.5 1-2.7 2-3.4M12 22a3 3 0 0 0 3-3c0-1.5-1-2.7-2-3.4" />
          <path d="M2 12a3 3 0 0 1 3-3c1.5 0 2.7 1 3.4 2M2 12a3 3 0 0 0 3 3c1.5 0 2.7-1 3.4-2" />
        </svg>
      );
    case 'forest':
      return (
        <svg {...svgProps}>
          <path d="M12 3l-5 7h3l-4 6h12l-4-6h3l-5-7z" />
          <line x1="12" y1="16" x2="12" y2="21" />
        </svg>
      );
    case 'local_shipping':
      return (
        <svg {...svgProps}>
          <rect x="1" y="5" width="14" height="11" rx="1" />
          <polygon points="15 8 19.5 8 23 11.5 23 16 15 16 15 8" />
          <circle cx="5.5" cy="17.5" r="2" />
          <circle cx="18.5" cy="17.5" r="2" />
        </svg>
      );
    case 'star': {
      const isFilled =
        filled || (typeof style?.fontVariationSettings === 'string' && style.fontVariationSettings.includes('"FILL" 1')) ||
        (typeof style?.fontVariationSettings === 'string' && style.fontVariationSettings.includes("'FILL' 1"));
      return (
        <svg {...svgProps} fill={isFilled ? 'currentColor' : 'none'}>
          <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
        </svg>
      );
    }
    case 'favorite':
      return (
        <svg {...svgProps} fill="currentColor">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      );
    case 'favorite_border':
      return (
        <svg {...svgProps}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      );
    default:
      return null;
  }
}
