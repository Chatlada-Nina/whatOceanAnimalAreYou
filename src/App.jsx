import React, { useState } from 'react'
import { motion } from 'framer-motion';
import arrowIcon from './assets/arrow.svg'


const months = [
  { name: 'January', image: './images/1.png'},
  { name: 'February', image: './images/2.png'},
  { name: 'March', image: './images/3.png'},
  { name: 'April', image: './images/4.png'},
  { name: 'May', image: './images/5.png'},
  { name: 'June', image: './images/6.png'},
  { name: 'July', image: './images/7.png'},
  { name: 'August', image: './images/8.png'},
  { name: 'September', image: './images/9.png'},
  { name: 'October', image: './images/10.png'},
  { name: 'November', image: './images/11.png'},
  { name: 'December', image: './images/12.png'},
];

const FlipCard = ({ month, image }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="w-75 h-75 perspective cursor-pointer"
      onClick={() => setFlipped((prev) => !prev)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front (Month Name) */}
        <div className="font-barrie absolute w-full h-full bg-[#0768b4] text-white rounded-xl flex items-center justify-center text-5xl backface-hidden shadow-lg">
          {month}
        </div>

        {/* Back (Image) */}
        <div
          className="absolute w-full h-full rounded-xl overflow-hidden backface-hidden shadow-lg"
          style={{
            transform: 'rotateY(180deg)',
          }}
        >
          <img src={image} alt={month} className="w-full h-full object-cover" />
        </div>
      </motion.div>
    </div>
  );
};

const App = () => {
  return (
    <div className='min-h-screen font-barrie bg-gradient-to-r from-white to-blue-200 flex flex-col items-center justify-center pb-16'>
      <img className='w-100 my-10' src="./images/0.png" alt="title-image" />
      <img src={arrowIcon} alt="arrow-icon" className='w-20 animate-bounce drop-shadow-xl contrast-150' />
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {months.map((month) => (
          <FlipCard key={month.name} month={month.name} image={month.image} />
        ))}
      </div>
    </div>
    </div>
  );

}

export default App
