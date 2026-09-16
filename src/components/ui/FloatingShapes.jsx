import { motion } from 'framer-motion';
import './FloatingShapes.css';

const codeSymbols = [
  { text: '</>', x: '8%', y: '18%', delay: 0, duration: 9, size: '1.4rem' },
  { text: '{ }', x: '82%', y: '12%', delay: 1, duration: 11, size: '1.5rem' },
  { text: 'const', x: '75%', y: '72%', delay: 2, duration: 10, size: '1.1rem' },
  { text: '=>', x: '18%', y: '78%', delay: 0.5, duration: 12, size: '1.3rem' },
  { text: 'React', x: '88%', y: '48%', delay: 1.5, duration: 8, size: '1.2rem' },
  { text: 'async', x: '6%', y: '52%', delay: 2.5, duration: 13, size: '1.1rem' },
  { text: 'git push', x: '45%', y: '12%', delay: 0.8, duration: 10, size: '1rem' },
];

export default function FloatingShapes() {
  return (
    <div className="floating-shapes" aria-hidden="true">
      {codeSymbols.map((item, i) => (
        <motion.div
          key={i}
          className="floating-code-symbol code-font"
          style={{
            left: item.x,
            top: item.y,
            fontSize: item.size,
          }}
          animate={{
            y: [0, -25, 12, -18, 0],
            x: [0, 12, -10, 6, 0],
            rotate: [0, 15, -10, 5, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.text}
        </motion.div>
      ))}
    </div>
  );
}
