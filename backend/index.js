require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const  bodyParser  = require("body-parser");
const  cors  = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const {OrdersModel } = require("./model/OrdersModel");

const authRoute = require("./Routes/AuthRoute");
const { userVerification } = require("./Middlewares/AuthMiddleware");
const axios = require("axios");

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "https://tradepulse-frontend-gamma.vercel.app",
        "https://tradepulse-dashboard-gray.vercel.app"], // Your React frontend & dashboard URLs
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // Required so cookies can be saved in the browser
  }));
app.use(bodyParser.json());
app.use(cookieParser());


//  app.get("/addholdings" , async(req,res) => {
//     let tempHoldings =  [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];
    
//     for (let item of tempHoldings) {
//         let holding = new HoldingsModel({
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//     });
//     await holding.save();
// };

// res.send("Done!");
// });

// app.get("/addpositions" , async(req,res) => {
//     let temp =  [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

//    for (let item of temp){
//     let position = new PositionsModel({
//         product: item.product,
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//         isLoss: item.isLoss,
//     });
//     await position.save();
//    }
//    res.send("khv,jk!");

// });

//for signup


app.use("/", authRoute);    //for sign up

app.get("/allHoldings" ,userVerification , async(req , res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get("/allPositions" ,userVerification, async(req , res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

mongoose.connect(url)
.then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
        console.log(`App started on port ${PORT}`);
    });
})
.catch((err) => {
    console.log("MongoDB connection failed:", err);
});

app.post("/newOrder" ,userVerification , async(req,res) => {
     const buyQty = Number(req.body.qty);    
    const buyPrice = Number(req.body.price); 
    let newOrder = new OrdersModel({
        name : req.body.name,
        qty : buyQty,
        price : buyPrice,
        mode : req.body.mode,
    });
    await newOrder.save();

    let existingHolding = await HoldingsModel.findOne({ name: req.body.name });
  if (existingHolding) {
    existingHolding.qty += buyQty;
    await existingHolding.save();
  } else {
    let newHolding = new HoldingsModel({
      name: req.body.name,
      qty: buyQty,
      avg: buyPrice,
      price: buyPrice,
      net: "+0.00%",
      day: "+0.00%",
    });
    await newHolding.save();
  }
    res.send("Order saved!");
});

app.post("/sellOrder" ,userVerification , async (req,res) => {
    const { name , qty , price , mode} = req.body;
  
    const stockExist = await HoldingsModel.findOne({name});
  

    const sellQty = Number(qty);

    if(!stockExist || stockExist.qty < sellQty){
        return res.status(400).json({
            message : `Stock quantity is more than u own or not exists`,
        });
    };

    stockExist.qty -= sellQty;
    if(stockExist.qty == 0){
        await HoldingsModel.deleteOne({name});
    }
    else{
        await stockExist.save();
    }

    const newSellOrder = new OrdersModel({
        name,
        qty : sellQty,
        price : Number(price),
        mode : "SELL",
    });

    await newSellOrder.save();
    res.status(200).json({ message: "Sell order executed!" });

});

//for live data


app.get("/quote/:symbol", async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const apiKey = process.env.FINNHUB_API_KEY;
     const finnhubEndpoint = "https://finnhub.io" + "/api/v1/quote";

    const response = await axios.get(finnhubEndpoint, {
        params: {
        symbol: symbol,
        token: apiKey,
  },
});


    res.json({
      name: symbol,
      price: response.data.c,
      percent: `${response.data.dp ? response.data.dp.toFixed(2) : "0.00"}%`,
      isDown: response.data.d < 0,
    });
  } catch (error) {
    console.error("Finnhub API Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch live quote" });
  }
});
