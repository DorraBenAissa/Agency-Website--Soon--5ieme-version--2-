import svgPaths from "../imports/svg-74j3fidpnv";
import { motion } from 'motion/react';

interface DecorativeArrowProps {
  type: 'arrow1' | 'arrow2' | 'arrow3' | 'arrow4' | 'arrow5' | 'arrow6' | 'arrow7' | 'arrow8' | 'arrow9' | 'arrow10' | 'arrow11' | 'arrow12';
  className?: string;
  animate?: boolean;
}

export function DecorativeArrow({ type, className = '', animate = true }: DecorativeArrowProps) {
  const arrowComponents = {
    // Arrow curving down-left
    arrow1: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 129.97 87.0094">
        <g>
          <path clipRule="evenodd" d={svgPaths.p2ae26c0} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p1213f800} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p310cbc00} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
    // Arrow pointing up
    arrow2: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 43.9137 129.718">
        <g>
          <path clipRule="evenodd" d={svgPaths.p3674d900} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p3f3b1a00} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
    // Arrow curving up
    arrow3: (
      null
    ),
    // Arrow curving right
    arrow4: (
      null
    ),
    // Arrow swooping down
    arrow5: (
      null
    ),
    // Arrow horizontal short
    arrow6: (
      null
    ),
    // Arrow pointing down
    arrow7: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54.1221 129.595">
        <g>
          <path clipRule="evenodd" d={svgPaths.p1daa93f0} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p2fab7a00} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
    // Arrow curving up-left
    arrow8: (
      null
    ),
    // Arrow curving diagonal
    arrow9: (
      null
    ),
    // Arrow thin pointing down
    arrow10: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4537 129.719">
        <g>
          <path clipRule="evenodd" d={svgPaths.p21143180} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p1abab800} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
    // Arrow long curving
    arrow11: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.0305 151.989">
        <g>
          <path clipRule="evenodd" d={svgPaths.p30e97e00} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
    // Arrow horizontal long
    arrow12: (
      <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 186.77 119.128">
        <g>
          <path clipRule="evenodd" d={svgPaths.p21ba0180} fill="currentColor" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p341fa8f0} fill="currentColor" fillRule="evenodd" />
        </g>
      </svg>
    ),
  };

  const arrowContent = arrowComponents[type];

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={className}
      >
        {arrowContent}
      </motion.div>
    );
  }

  return <div className={className}>{arrowContent}</div>;
}