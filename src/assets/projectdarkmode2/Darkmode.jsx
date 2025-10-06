// Darkmode.js
import React, { useState } from 'react';
import './Darkmode.css';

function Darkmode() {
    const [isdarkmode, setIsdarkmode] = useState(false);

    const toggleTheme = () => {
        setIsdarkmode(!isdarkmode);
    };

    return (
        <div className={`container ${isdarkmode ? "dark-mode" : "light-mode"}`}>
            <h2>Darkmode</h2>
            <div className="contentactive">
                <label className='switch'>
                    <input
                        type='checkbox'
                        checked={isdarkmode}
                        onChange={toggleTheme}
                    />
                    <span className="slider"></span>
                </label>
                <span className="mode-text">
                    {isdarkmode ? 'Dark-mode' : 'Light-mode'}
                </span>
            </div>
        </div>
    );
}

export default Darkmode;
