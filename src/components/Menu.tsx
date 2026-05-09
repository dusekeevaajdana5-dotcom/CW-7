import type { Item } from "../App";

interface Props {
    items: Item[];
    onAddItem: (id: string) => void;

}

const Menu = ({ items, onAddItem }: Props) => {
    return (
        <div className={'added-items'}>
            {items.map((item) => (
                <div className='added-item'
                     onClick={() => {
                         onAddItem (item.id)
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
    );
};

export default Menu;