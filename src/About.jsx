import React from 'react';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-100 py-12 px-6">
            <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">

                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    About Us
                </h1>

                {/* Description */}
                <p className="text-gray-600 text-lg leading-relaxed mb-6 text-center">
                    Welcome to <span className="font-semibold text-blue-500">MyApp</span>!
                    We are passionate about building modern, user-friendly web applications.
                    Our goal is to provide a seamless experience for users while maintaining
                    clean and efficient design.
                </p>

                {/* Sections */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">

                    {/* Mission */}
                    <div className="bg-blue-50 p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold mb-3 text-blue-600">
                            Our Mission
                        </h2>
                        <p className="text-gray-600">
                            To create high-quality digital products that solve real-world
                            problems and deliver value to users.
                        </p>
                    </div>

                    {/* Vision */}
                    <div className="bg-green-50 p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold mb-3 text-green-600">
                            Our Vision
                        </h2>
                        <p className="text-gray-600">
                            To become a leading platform known for innovation,
                            reliability, and great user experience.
                        </p>
                    </div>

                    {/* Values */}
                    <div className="bg-purple-50 p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold mb-3 text-purple-600">
                            Our Values
                        </h2>
                        <p className="text-gray-600">
                            We believe in simplicity, transparency, and continuous
                            improvement in everything we build.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default About;