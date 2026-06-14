import React from 'react'
import './suiteSelectModal.scss'

const SuiteSelectModal = (props) => {
    const {selected,onSelect} = props

    const rooms = [
        { id: 1, name: "La Fortaleza", price: "850" },
        { id: 2, name: "El Bastion", price: "900"},
        { id: 3, name: "La Atalaya", price: "980"},
        { id: 4, name: "Los Vigias", price: "1100"},
    ];



    return (
        <div className="suite-select">
                <ul className="suite-select__list">
                    {rooms.map((room) => (
                        <li
                            key={room.id}
                            className="suite-select__item"
                            onClick={() => {
                                onSelect(room);
                            }}
                        >
                            <div className="suite-select__info">
                                <p className="suite-select__name">{room.name}</p>
                                <p className="suite-select__price">From {room.price} € / night</p>
                            </div>
                        </li>
                    ))}
                </ul>

        </div>
    )
}

export default SuiteSelectModal