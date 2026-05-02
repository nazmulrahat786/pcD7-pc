import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 text-sm py-4">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2">
                
                <p>© {new Date().getFullYear()} MyApp</p>
                <p>All rights reserved</p>

            </div>
        </footer>
    );
};

export default Footer;