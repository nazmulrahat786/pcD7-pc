import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-950 border-t border-white/10 text-gray-400 text-sm py-6 mt-10">

            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">

                {/* Left */}
                <p className="text-gray-500">
                    © {new Date().getFullYear()} <span className="text-white font-semibold">MyApp</span>
                </p>

                {/* Center */}
                <p className="text-gray-500">
                    All rights reserved
                </p>

           

            </div>

        </footer>
    );
};

export default Footer;