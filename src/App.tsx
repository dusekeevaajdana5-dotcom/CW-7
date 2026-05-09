import './App.css';
import {useState} from "react";
import cup from './assets/cup-hot-fill.svg';
import fork from './assets/fork-knife.svg';
import OrderDetails from "./components/orderDetails.tsx";

export interface Item {
    id: string;
    name: string;
    image: string;
    price: number;
    amount: number;
}

const App = () => {
    const [items, setItems] = useState<Item[]>([
        {id: '1', image: fork, name: 'Hamburger', price: 80, amount: 0},
        {id: '2', image: fork, name: 'Cheeseburger', price: 90, amount: 0},
        {id: '3', image: fork, name: 'Fries', price: 45, amount: 0},
        {id: '4', image: cup, name: 'Coffee', price: 70, amount: 0},
        {id: '5', image: cup, name: 'Tea', price: 50, amount: 0},
        {id: '6', image: cup, name: 'Cola', price: 40, amount: 0}
    ]);


    const addItem = (id: string) => {
        setItems(prev => prev.map(item => item.id === id
            ? {...item, amount: item.amount + 1}
            : item));

    };


    const getTotalPrice =
        items.reduce((acc, item) => acc + (item.price * item.amount), 0);


    const removeItem = (id: string) => {
        setItems(prev =>
            prev.map(item => {
                if (item.id === id) {
                    if (item.amount > 0) {
                        return {
                            ...item,
                            amount: item.amount - 1
                        };
                    }
                }
                return item;
            })
        );
    };


    return (
        <div className="container">
                <OrderDetails items={items} onRemoveItem={removeItem} onGetTotalPrice={() => getTotalPrice}/>
            <div className={'added-items'}>
                {items.map((item) => (
                    <div className='added-item'
                         onClick={() => {
                        addItem(item.id)
                    }}
                         key={item.id}>
                        <img className={'images'} src={item.image} alt={item.name}/>
                        <div className='added-name'>
                            <h3>{item.name}</h3>
                            <p className={'price'}>{item.price} KGZ</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App
