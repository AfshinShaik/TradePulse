import React from "react";
import { useState , useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";
import { watchlist } from "../data/data";

const SellActionWindow = ( { uid } ) => {
    const stockItem = watchlist.find((stock) => stock.name === uid);
    const autoPrice = stockItem ? stockItem.price : 0;

    const [stockQuantity, setStockQuantity] = useState(1);
    const [stockPrice, setStockPrice] = useState(autoPrice);
    
    const generalContext = useContext(GeneralContext);

    const handleSellClick = async() => {
        try{
        const response = await axios.post(`${process.env.REACT_APP_API_URL}/sellOrder` , {
            name : uid,
            qty : stockQuantity,
            price : stockPrice,
            mode : "SELL",
        });
        alert(response.data.message);
        generalContext.closeSellWindow();
        }
        catch (error) {
      console.error("Sell error details:", error);
      alert(
        error.response?.data?.message ||
        error.message ||
        "Failed to execute sell order"
      );
    }
        

    };

    const handleCancelClick = () => {
        generalContext.closeSellWindow();
    };

    return (
        <div className="container" id="buy-window" draggable="true">
              <div className="regular-order">
                <div className="inputs">
                  <fieldset>
                    <legend>Qty.</legend>
                    <input
                      type="number"
                      name="qty"
                      id="qty"
                      onChange={(e) => setStockQuantity(e.target.value)}
                      value={stockQuantity}
                    />
                  </fieldset>
                  <fieldset>
                    <legend>Price</legend>
                    <input
                      type="number"
                      name="price"
                      id="price"
                      step="0.05"
                      onChange={(e) => setStockPrice(e.target.value)}
                      value={stockPrice}
                    />
                  </fieldset>
                </div>
              </div>
        
              <div className="buttons">
                <span>Margin required ₹140.65</span>
                <div>
                  <Link className="btn btn-blue" onClick={handleSellClick}>
                    Sell
                  </Link>
                  <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
    );

};
export default SellActionWindow;