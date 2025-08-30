import React from 'react'
import { Link } from "react-router-dom";
import SectionWrapper from './SectionWrapper'
import "../assets/css/present.css";
function Present() {
  return (
    <SectionWrapper>
      <div className='mb-64'>
        <h1 className="absolute -top-[7rem] left-0 right-0 text-center flex items-center justify-center text-xl font-extrabold text-customBlue drop-shadow-lg">
          Click the box to see your gifts!
        </h1>
      </div>
      <div className="birthday-gift">
        <input id='click' type='checkbox'/>
        <label className='gift' htmlFor='click'>
          <div className="gift-top"></div>
          <div className="gift-bottom"></div>
          <div id="raffle-red" className="entry raffle raffle-1">
            <div className="no-scale">
              <span className="ticket-text">萬事勝意</span>
            </div>
          </div>
          <div id="raffle-red" className="entry raffle raffle-2">
            <div className="no-scale">
              <span className="ticket-text">順遂無憂</span>
            </div>
          </div>
          <div id="raffle-red" className="entry raffle raffle-3">
            <div className="no-scale">
              <span className="ticket-text">平安喜樂</span>
            </div>
          </div>
        </label>
        <div className="flex justify-center mt-4 mb-10 relative z-10">
          <Link to="/">
            <p className="px-7 py-3 bg-customBlue text-white rounded-full hover:bg-blue-600 font-medium text-base text-center shadow-lg">
              再看一遍
            </p>
          </Link>
      </div>
      </div>
    </SectionWrapper>
  )
}

export default Present