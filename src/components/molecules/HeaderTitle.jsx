import {useEffect} from 'react';
import { AnimatePresence, motion} from 'framer-motion';


export default function HeaderTitle({ first_title, second_title }) {
  return (
    <div
      className="header_title"
    >
      <h1>{first_title }</h1>
      <AnimatePresence mode="wait">
        <motion.h1
          key={second_title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {second_title}
        </motion.h1>
      </AnimatePresence>
    </div>
  )
}