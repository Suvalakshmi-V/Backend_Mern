const Celebrations = () => {

    const events = [

        {
            title: "Lighting Diyas",
            description: "Decorate your home with beautiful traditional lamps.",
            image: "https://images.unsplash.com/photo-1606293926075-69a00db42a09?auto=format&fit=crop&w=800&q=80",
            icon: "🪔"
        },

        {
            title: "Rangoli Celebration",
            description: "Create colourful rangoli designs with flowers and colours.",
            image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=80",
            icon: "🎨"
        },

        {
            title: "Sweets & Food",
            description: "Celebrate the festival by sharing delicious sweets.",
            image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
            icon: "🍬"
        }

    ];

    return (

        <div className="max-w-7xl mx-auto px-8 py-16">

            <div className="text-center mb-14">

                <p className="text-orange-600 tracking-widest font-semibold text-sm">
                    FESTIVAL ACTIVITIES
                </p>

                <h1 className="text-5xl font-bold text-gray-800 mt-4">
                    Diwali Celebrations
                </h1>

                <p className="text-gray-500 mt-4">
                    Celebrate the festival with beautiful traditions and happiness.
                </p>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

                {events.map((event, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition"
                    >

                        <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-64 object-cover"
                        />

                        <div className="p-7">

                            <span className="text-3xl">
                                {event.icon}
                            </span>

                            <h2 className="text-2xl font-bold text-gray-800 mt-4">
                                {event.title}
                            </h2>

                            <p className="text-gray-500 text-sm leading-7 mt-3">
                                {event.description}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

            <div className="bg-orange-50 text-center p-12 rounded-2xl mt-16">

                <h2 className="text-3xl font-bold text-orange-700">
                    Celebrate With Happiness ❤️
                </h2>

                <p className="text-gray-500 mt-4">
                    Make memories, spread kindness and enjoy every moment.
                </p>

            </div>

        </div>

    );

};

export default Celebrations;