import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <header className="bg-gray-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                
                {/* Logo */}
                <h1 className="text-xl font-bold">MyApp</h1>

                {/* Navigation */}
                <nav className="space-x-6">
                    <NavLink to="/" className="hover:text-gray-300">Home</NavLink>
                    <NavLink to="/users" className="hover:text-gray-300">Users</NavLink>
                    <NavLink to="/about" className="hover:text-gray-300">About</NavLink>
                    <NavLink to="/profile" className="hover:text-gray-300">Profile</NavLink>
                </nav>

            </div>
        </header>
    );
};

export default Header;