import "./header.scss";
import {ButtonGlass} from "../../../shared/button-glass"
import {LanguageSwitcher} from "../../../features/lang-switch";
import React from 'react'

const Header = () => {
    const navItems = [
        {
            label: "Experience",
            href: "#experience",
        },
        {
            label: "Suites",
            href: "#suites",
        },
        {
            label: "Amenities",
            href: "#amenities",
        },
        {
            label: "Location",
            href: "#location",
        }
    ];

    return (
        <header className="header">
            <div className="header__left">
                <a href="/" className="header__brand" aria-label="Home">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_493_18)">
                            <path d="M3 41V19H5V23H11V7H13V11H19V7H21V11H27V7H29V11H35V7H37V23H43V19H45V41H29V36C29 34.592 28.5187 33.4067 27.556 32.444C26.5933 31.4813 25.408 31 24 31C22.592 31 21.4067 31.4813 20.444 32.444C19.4813 33.4067 19 34.592 19 36V41H3ZM19 23H21V18.616H19V23ZM27 23H29V18.616H27V23Z" fill="white"/>
                        </g>
                        <defs>
                            <clipPath id="clip0_493_18">
                                <rect width="48" height="48" fill="white"/>
                            </clipPath>
                        </defs>
                    </svg>
                </a>

                <LanguageSwitcher/>
            </div>

            <nav className="header__nav" aria-label="Main navigation">
                {navItems.map((item) => (
                    <a key={item.href} href={item.href} className="header__nav-link">
                        {item.label}
                    </a>
                ))}
            </nav>

            <ButtonGlass/>
        </header>
    )
}
export default Header
