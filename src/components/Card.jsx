import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import "../assets/css/card.css";
import { Link } from 'react-router-dom'; 

function Card() {
  const [cardClass, setCardClass] = useState("");
  const [isCardOpened, setIsCardOpened] = useState(false);
  const timerRef = useRef(null);

  const toggleCard = () => {
    if (cardClass === "" || cardClass === "close-half") {
      setCardClass("open-half");
      setIsCardOpened(true); 
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("open-fully");
        timerRef.current = null;
      }, 1000);
    } else {
      setCardClass("close-half");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("");
        timerRef.current = null;
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-clip">
    <div className="w-[400px]  h-screen flex flex-col items-center justify-center">
      <motion.div  initial={{ opacity: 0, visibility: "hidden" }}
          animate={{ opacity: 1, visibility: "visible" }}
          transition={{duration: 1.2}}>
      <div id="card" className={`${cardClass}`} onClick={toggleCard}>     
        <div id="card-inside">
          <div className="wrap" >
             <p>
                今日，恭祝你生日愉快。年年如是，歲月似水，儘管時光流轉，我們依舊在此刻，相遇在這如水般靜謐的日子裡。你我於世間匆匆行走，世事如棋，心境如風，時常不得不隨波逐流。但今天，願這片刻的靜謐成為你心中的一方淨土，安寧與喜悅伴隨你度過新的年輪。生日並非只是一年一次的慶祝，它提醒我們，生命中每一次的蛻變與成長，都是寶貴且值得銘記的。
              </p>
              <p>
                歲月若能如意，願你此生平安，心有所依。那些未曾走過的路，願你在未來的日子裡踏實而堅定。生日快樂，朋友。
              </p>
            <p className="signed">Senjougahara</p>
          </div>
        </div>

        <div id="card-front">
          <div className="wrap flex items-center justify-center h-full">
            <h1>生日快樂</h1>
          </div>
        </div>
    </div>

      </motion.div>

    {/* prone to bugs */}
      {isCardOpened && (
        <motion.div className="-mt-[3rem]" initial={{ opacity: 0, visibility: "hidden" }}
        animate={{ opacity: 1, visibility: "visible" }}
        transition={{duration: 1.2}}> 
        <Link to ='/cake'>
        <p className="-mt-[4rem] px-7 py-3 bg-customBlue text-white font-medium text-base rounded-full hover:bg-blue-600">
            Next Page
          </p>
        </Link>
            
        </motion.div>
         
        )}

    </div>
    
    </div>
    
  );
}

export default Card;