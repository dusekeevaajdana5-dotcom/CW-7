import type { Item } from "../App";

interface Props {
    items: Item[];
    onRemoveItem: (id: string) => void;
    onGetTotalPrice:() => number;
}

const OrderDetails = ({ items, onRemoveItem, onGetTotalPrice }: Props) => {
    return (
        <div className={'order-details'}>
            {items
                .filter(item => item.amount > 0)
                .map(item => (
                    <div className={'order-details-inner'}
                         key={item.id}>
                        <h3 className={'name'}>{item.name}</h3>
                        <span className={'amount'}>x {item.amount}</span>
                        <p className={'price'}>{item.price} KGZ</p>
                        <button className={'btn'} onClick={() => onRemoveItem(item.id)}>X</button>
                    </div>
                )) }
            <p className={'price'}>Total Price : <b>{onGetTotalPrice()}</b></p>
        </div>
    );
};

export default OrderDetails;