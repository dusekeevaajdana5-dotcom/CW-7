import './App.css';
import { useState } from "react";
import cup from './assets/cup-hot-fill.svg';
import fork from './assets/fork-knife.svg';

const App = () => {
  const [items, setItems] = useState([
    {id:'1', image: fork, name:'Hamburger', price: 80},
    {id:'2', image: fork, name:'Cheeseburger', price: 90},
    {id:'3', image: fork, name:'Fries', price: 45},
    {id:'4', image: cup, name:'Coffee', price: 70},
    {id:'5', image: cup, name:'Tea', price: 50},
    {id:'6', image: cup, name:'Cola', price: 40}
  ]);

  const getTotalPrice = () => {

  };

  return (
      <div className="container">
        <div className={'order-details'}>
            <button className={'btn'}>X</button>
            <p>Total Price <b>{}</b></p>
        </div>
        <div className={'added-items'}>
          {items.map((item) => (
              <div className='added-item'
                  key={item.id}>
                  <img className={'images'} src={item.image} alt={item.name}/>
                  <div className='added-name'>
                      <h3>{item.name}</h3>
                      <p>{item.price} KGZ</p>
                  </div>
              </div>
          ))}

        </div>
      </div>
  )
}

export default App
