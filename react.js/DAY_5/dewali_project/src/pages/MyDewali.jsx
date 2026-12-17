import { useState } from "react";

const MyDiwali = () => {

    const [memory, setMemory] = useState("");

    const [saved, setSaved] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        setSaved(memory);

    };

    return (

        <div className="max-w-6xl mx-auto px-8 py-16">

            <div className="text-center mb-12">

                <p className="text-orange-600 tracking-widest font-semibold text-sm">
                    MY FESTIVE JOURNEY
                </p>

                <h1 className="text-5xl font-bold text-gray-800 mt-4">
                    My Diwali 2026
                </h1>

                <p className="text-gray-500 mt-4">
                    Create beautiful memories and save your favourite moments.
                </p>

            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">

                <img
                    src="https://images.unsplash.com/photo-1574267432553-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85"
                    alt="Diwali decoration"
                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                />

                <form
                    onSubmit={handleSubmit}
                    className="bg-orange-50 p-8 rounded-2xl"
                >

                    <h2 className="text-2xl font-bold text-gray-800">
                        My Diwali Memories
                    </h2>

                    <p className="text-gray-500 text-sm mt-3 mb-6">
                        Write about your special Diwali celebration.
                    </p>

                    <textarea
                        value={memory}
                        onChange={(e) => setMemory(e.target.value)}
                        placeholder="Write your Diwali memories here..."
                        className="w-full p-4 border border-orange-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 min-h-40"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white py-3 rounded-lg mt-5 hover:bg-orange-700"
                    >
                        Save My Memory
                    </button>

                    {saved && (

                        <div className="bg-white p-5 rounded-lg mt-6">

                            <h3 className="font-bold text-orange-700">
                                Your Diwali Memory 🪔
                            </h3>

                            <p className="text-gray-600 mt-3 whitespace-pre-wrap">
                                {saved}
                            </p>

                        </div>

                    )}

                </form>

            </div>

        </div>

    );

};

export default MyDiwali;