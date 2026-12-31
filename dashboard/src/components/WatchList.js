import React  from "react";
import  { useState, useContext , useEffect } from "react";

import GeneralContext from "./GeneralContext";

import { Tooltip , Grow } from "@mui/material";
import { watchlist  } from "../data/data";


import {BarChartOutlined, KeyboardArrowDown , KeyboardArrowUp, MoreHoriz} from "@mui/icons-material";

import { DoughnutChart } from "./DoughnutChart";

 // const labels = watchlist.map( ( subArray ) => subArray["name"]);


const WatchList = () => {
  
    // for live data

  const [liveWatchlist, setLiveWatchlist] = useState(watchlist);
  const labels = liveWatchlist.map((subArray) => subArray["name"]);


  useEffect(() => {
    const interval = setInterval(() => {
      setLiveWatchlist((prevStocks) =>
        prevStocks.map((stock) => {
          // Random change between -0.5% and +0.5% every 3 seconds
          const changePercent = (Math.random() - 0.5) * 1;
          const newPrice = +(stock.price * (1 + changePercent / 100)).toFixed(2);
          const isDown = newPrice < stock.price;

          return {
            ...stock,
            price: newPrice,
            percent: `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(2)}%`,
            isDown: isDown,
          };
        })
      );
    }, 3000); // Updates every 3 seconds

    return () => clearInterval(interval);
  }, []);

  //  const data = {
  //   labels,
  //   datasets: [
  //     {
  //       label: "Price",
  //       data:   watchlist.map ( (stock) => stock.price),
  //       backgroundColor: [
  //         'rgba(255, 99, 132, 0.5)',
  //         'rgba(54, 162, 235, 0.5)',
  //         'rgba(255, 206, 86, 0.5)',
  //         'rgba(75, 192, 192, 0.5)',
  //         'rgba(153, 102, 255, 0.5)',
  //         'rgba(255, 159, 64, 0.5)'
  //       ],
  //       borderColor: [
  //         'rgba(255, 99, 132, 1)',
  //         'rgba(54, 162, 235, 1)',
  //         'rgba(255, 206, 86, 1)',
  //         'rgba(75, 192, 192, 1)',
  //         'rgba(153, 102, 255, 1)',
  //         'rgba(255, 159, 64, 1)'
  //       ],
  //       borderWidth: 1
  //     }
  //   ]
  // }

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data:   liveWatchlist.map ( (stock) => stock.price),
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(153, 102, 255, 0.5)',
          'rgba(255, 159, 64, 0.5)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
      }
    ]
  }


  
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {liveWatchlist.length} / 50</span>
      </div>

      <ul className="list">
        {liveWatchlist.map( ( stock , index ) => {
          return (
             <WatchListItem stock={stock} key={index} />
        );
        })}
      </ul>
      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;


const WatchListItem = ({stock}) => {
  const [showWatchListActions ,  setShowWatchListActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchListActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchListActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent" > {stock.percent}</span>
          {stock.isDown ? <KeyboardArrowDown className="down" /> : <KeyboardArrowUp className="up" />}
          <span className="price" > {stock.price}</span>
        </div>
      </div>
      { showWatchListActions && <WatchListActions uid={stock.name} />}
    </li>
  )


}


const WatchListActions = ({ uid }) => {

  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };

  const handleSellClick = () => {
    generalContext.openSellWindow(uid);
  };

  return (
  <span className="actions">
    <span>
      <Tooltip
        title="Buy (B)"
        placement="top"
        arrow
        TransitionComponent={Grow}>
          <button className="buy" onClick={handleBuyClick}>Buy</button>
        </Tooltip>
      <Tooltip
        title="Sell (S)"
        placement="top"
        arrow
        TransitionComponent={Grow}>
          <button className="sell" onClick={handleSellClick}>Sell</button>
        </Tooltip>
      <Tooltip
        title="Analytics (A)"
        placement="top"
        arrow
        TransitionComponent={Grow}>
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
      <Tooltip
        title="More"
        placement="top"
        arrow
        TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
    </span>

  </span>
  );
}