"use client";

import { useState } from "react";
import Link from "next/link";
import "../../styles/navigation.css";

export default function Navigation() {
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <nav className="navigation">
            <div className="navigationContent">
                {/* Logo */}
                <Link href="/">
                    <div className="logoView">
                        <h1>CityArt</h1>
                        <p>Architecture & Planning</p>
                    </div>
                </Link>

                {/* Burger */}
                <div
                    className={`homeBurger ${openMenu ? "active" : ""}`}
                    onClick={() => setOpenMenu(!openMenu)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                {/* Nav Links */}
                <ul className={`navLinks ${openMenu ? "active" : ""}`}>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About Us</Link></li>
                    <li><Link href="/projects">Projects We Done</Link></li>
                    <li><Link href="/services">Our Service</Link></li>
                    <li><Link href="/contact">Contact</Link></li>

                    {/* Mobile CTA */}
                    <li className="mobileCTA">
                        <Link href="/contact" className="enqBtnM">
                            Let’s Talk
                        </Link>
                    </li>
                </ul>

                {/* Desktop CTA */}
                <Link href="/contact" className="enqBtn desktopCTA">
                    Let’s Talk
                </Link>
            </div>
        </nav>
    );
}
