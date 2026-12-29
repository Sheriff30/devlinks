import type { SVGProps } from 'react';

export default function ChevronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="9" viewBox="0 0 14 9" fill="none" aria-hidden="true" {...props}>
      <path stroke="currentColor" strokeWidth="2" d="m1 1 6 6 6-6" />
    </svg>
  );
}
