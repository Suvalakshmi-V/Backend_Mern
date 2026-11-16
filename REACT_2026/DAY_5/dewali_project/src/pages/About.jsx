const About = () => {

    return (

        <div className="max-w-7xl mx-auto px-8 py-16">

            <div className="text-center mb-14">

                <p className="text-orange-600 font-semibold tracking-widest text-sm">
                    OUR FESTIVAL
                </p>

                <h1 className="text-5xl font-bold text-gray-800 mt-4">
                    About Diwali
                </h1>

                <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-7">
                    Diwali is the festival of lights, happiness, love and
                    the victory of good over evil.
                </p>

            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">

                <img
                    src="https://images.unsplash.com/photo-1606293926075-69a00db42a09?auto=format&fit=crop&w=1000&q=80"
                    alt="Diwali lamps"
                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                />

                <div>

                    <h2 className="text-3xl font-bold text-gray-800">
                        The Beauty Of Diwali
                    </h2>

                    <p className="text-gray-500 mt-5 leading-8">
                        Diwali, also known as Deepavali, is one of the
                        most celebrated festivals in India.
                    </p>

                    <p className="text-gray-500 mt-4 leading-8">
                        People decorate their homes with diyas, colourful
                        lights and rangoli. Families share sweets, wear
                        traditional clothes and celebrate together.
                    </p>

                    <p className="text-gray-500 mt-4 leading-8">
                        Diwali teaches us that light always brings hope
                        and happiness into our lives.
                    </p>

                </div>

            </div>

            <div className="grid md:grid-cols-3 gap-7 mt-16">

                <div className="bg-orange-50 p-8 rounded-xl text-center">

                    <div className="text-4xl">🪔</div>

                    <h3 className="text-xl font-bold mt-4">
                        Lighting Diyas
                    </h3>

                    <p className="text-gray-500 text-sm mt-3">
                        Bring brightness and positivity into our homes.
                    </p>

                </div>

                <div className="bg-orange-50 p-8 rounded-xl text-center">

                    <div className="text-4xl">🎨</div>

                    <h3 className="text-xl font-bold mt-4">
                        Rangoli Designs
                    </h3>

                    <p className="text-gray-500 text-sm mt-3">
                        Welcome happiness with beautiful rangoli.
                    </p>

                </div>

                <div className="bg-orange-50 p-8 rounded-xl text-center">

                    <div className="text-4xl">🍬</div>

                    <h3 className="text-xl font-bold mt-4">
                        Sharing Sweets
                    </h3>

                    <p className="text-gray-500 text-sm mt-3">
                        Share love and sweetness with everyone.
                    </p>

                </div>

            </div>

        </div>

    );

};

export default About;