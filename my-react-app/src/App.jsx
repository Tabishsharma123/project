import React from "react";
import "./App.css";
import Header from "./component/Header";
import RestaurantCard from "./component/RestaurantCard";
import { cardData } from "./component/util";

function App() {
  // Extract restaurant info array from cardData
  const restaurantInfos = cardData.cards[0].card.card.imageGridCards.info;

  return (
    <>
      <Header />
      <div className="restaurant-list">
        {restaurantInfos.map((info) => (
          <RestaurantCard key={info.id} resData={info} />
        ))}
      </div>
    </>
  );
}

export default App;
