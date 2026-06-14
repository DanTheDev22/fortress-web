import { useState } from "react";
import './lang-switch.scss'

export function LanguageSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const [language, setLanguage] = useState("EN");

    const languages = ["EN", "RO", "RU"];

    return (
<div className="language">
    <button
            className={`language__trigger ${isOpen ? "is-open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            type="button"
    >
        <span>{language}</span>
        <span className="language__chevron">⌄</span>
    </button>

    <div className={`language__menu ${isOpen ? "is-open" : ""}`}>
        {languages.map((item) => (
                <button
                        key={item}
                        className={`language__option ${language === item ? "is-active" : ""}`}
                        onClick={() => {
                            setLanguage(item);
                            setIsOpen(false);
                        }}
                        type="button"
                >
                    {item}
                </button>
        ))}
    </div>
</div>
    );
    }