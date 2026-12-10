import React from 'react';
import Item from '../../interfaces/Item';

interface Props {
    items: Item[];
}

const InventoryList = (props: Props) => {
    const { items } = props;
    const instructions = 'Click +1 to restock the inventory.';
    const title = 'Inventory';
    const subtitle = 'List of the ingredients available';
    const indents: any[] = [];

    items.forEach((element: Item, index) => {
        indents.push(
            <div key={index} className="inventory-row">
                <div className="inventory-item-name">{element.name} </div>
                <div className="inventory-cost">${element.cost.toFixed(2)}</div>
                <div className="inventory-units">{element.units}</div>
            </div>
        )
    });

    return (
        <div className="panel">
            <h1>{title}</h1>
            <h2 className="subtitle">{subtitle}</h2>
            {
                indents.length > 0 ? (
                    indents
                ) : (<div>{instructions}</div>)
            }
        </div>
    );
}

export default InventoryList;