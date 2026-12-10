import React from 'react';
import Drink from '../../interfaces/Drink';
import Ingredient from '../../interfaces/Ingredient';
import Item from '../../interfaces/Item';

interface Props {
    sale: Drink;
    items: Item[];
}

const Sale = (props: Props) => {
    const { sale, items } = props;
    const instructions = 'Select a drink from the list.';
    const title = 'Barista Matic';
    const subtitle = 'Would you like a coffee ?';
    const indents: any[] = [];

    sale.ingredients.forEach((ingredient: Ingredient, index) => {
        const temp = items.find((item: Item) => {
            return item.id === ingredient.itemId;
        });
        if (temp) {
            indents.push(
                <div key={index} className="sale-row">
                    <div className="sale-item-name">{temp.name} </div>
                    <div className="sale-units">{ingredient.units}</div>
                    <div className="sale-cost">${temp.cost.toFixed(2)}</div>
                </div>
            );
        }
    });
    
    return (
        <div className="panel">
            <h1>{title}</h1>
            <h2 className="subtitle">{subtitle}</h2>
            {sale.name.length > 0 ? (
                <div>
                    <div className="sale-row">Receipt: {sale.receipt}</div>
                    <div className="sale-row">Sale: {sale.timestamp}</div>
                    <div className="sale-row">Cashier: {sale.cashier}</div>
                    <div className="sale-row">Ingredients:</div>
                    {indents}
                    <div className="sale-row">Total:</div>
                    <div className="sale-row">
                        <div className="sale-item-name">{sale.name} </div>
                        <div className="sale-units">1</div>
                        <div className="sale-cost">${sale.cost.toFixed(2)}</div>
                    </div>
                </div>
            ) : (<div>{instructions}</div>)
            }
        </div>
    );
}

export default Sale;