import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

    return (

        <div>

            {/* Hero Section */}

            <section className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-12 items-center">

                <div>

                    <p className="text-orange-600 font-semibold tracking-widest text-sm mb-5">
                        ✨ THE FESTIVAL OF LIGHTS
                    </p>

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">

                        Celebrate The
                        <span className="text-orange-600"> Light </span>

                        Of Happiness

                    </h1>

                    <p className="text-gray-500 mt-6 leading-8">
                        Welcome to Diwali 2026. Celebrate beautiful traditions,
                        happiness, family moments and the joy of togetherness.
                    </p>

                    <div className="flex gap-4 mt-8">

                        <button
                            onClick={() => navigate("/about")}
                            className="bg-orange-600 text-white px-7 py-3 rounded-lg hover:bg-orange-700"
                        >
                            Explore Diwali →
                        </button>

                        <button
                            onClick={() => navigate("/gallery")}
                            className="border border-orange-500 text-orange-600 px-7 py-3 rounded-lg hover:bg-orange-50"
                        >
                            View Gallery
                        </button>

                    </div>

                    <p className="text-yellow-600 mt-10 text-sm">
                        🪔 Light • Love • Happiness • Prosperity
                    </p>

                </div>

                <div>

                    <img
                        src="https://images.unsplash.com/photo-1606293926075-69a00db42a09?auto=format&fit=crop&w=1000&q=85"
                        alt="Diwali Diyas"
                        className="w-full h-[420px] object-cover rounded-2xl shadow-xl"
                    />

                </div>

            </section>

            {/* Festival Highlights */}

            <section className="bg-orange-50 py-16 px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">

                        <p className="text-orange-600 text-sm font-semibold tracking-widest">
                            FESTIVAL HIGHLIGHTS
                        </p>

                        <h2 className="text-4xl font-bold text-gray-800 mt-3">
                            Celebrate Every Moment
                        </h2>

                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <img
                                src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=80"
                                className="w-full h-56 object-cover"
                                alt="Rangoli"
                            />

                            <div className="p-6">

                                <h3 className="text-xl font-bold text-gray-800">
                                    Beautiful Rangoli
                                </h3>

                                <p className="text-gray-500 text-sm mt-3 leading-6">
                                    Decorate your home with beautiful and colourful rangoli designs.
                                </p>

                            </div>

                        </div>

                        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <img
                                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80"
                                className="w-full h-56 object-cover"
                                alt="Festival lights"
                            />

                            <div className="p-6">

                                <h3 className="text-xl font-bold text-gray-800">
                                    Festival Lights
                                </h3>

                                <p className="text-gray-500 text-sm mt-3 leading-6">
                                    Light up your home with beautiful lamps and decorations.
                                </p>

                            </div>

                        </div>

                        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <img
                                src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80"
                                className="w-full h-56 object-cover"
                                alt="Celebration"
                            />

                            <div className="p-6">

                                <h3 className="text-xl font-bold text-gray-800">
                                    Happy Celebrations
                                </h3>

                                <p className="text-gray-500 text-sm mt-3 leading-6">
                                    Enjoy special moments with your family and friends.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Bottom Wish */}

            <section className="text-center py-20 px-5">

                <h2 className="text-4xl font-bold text-orange-700">
                    Happy Diwali 2026 🪔
                </h2>

                <p className="text-gray-500 mt-4">
                    May your life shine with happiness, peace and prosperity.
                </p>

            </section>

        </div>

    );

};

export default Home;