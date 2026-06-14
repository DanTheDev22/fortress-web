
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import './dayPicker.scss'
import {useState} from "react";

export function MyDatePicker({ selected, onSelect }) {
    const [range, setRange] = useState();

    return (
        <DayPicker
            mode="range"
            selected={selected}
            onSelect={onSelect}
            animate
            numberOfMonths={2}
            disabled={{ before: new Date() }}
            defaultMonth={selected?.from ?? new Date()}
        />
    );
}