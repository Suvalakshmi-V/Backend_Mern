import { useState } from "react";

const Gallery = () => {

    const [images, setImages] = useState([]);

    const [videos, setVideos] = useState([]);

    const handleImage = (e) => {

        const files = Array.from(e.target.files);

        const newImages = files.map((file) => ({
            name: file.name,
            url: URL.createObjectURL(file)
        }));

        setImages((previous) => [...previous, ...newImages]);

        e.target.value = "";

    };

    const handleVideo = (e) => {

        const files = Array.from(e.target.files);

        const newVideos = files.map((file) => ({
            name: file.name,
            url: URL.createObjectURL(file)
        }));

        setVideos((previous) => [...previous, ...newVideos]);

        e.target.value = "";

    };

    const defaultImages = [

        "https://images.unsplash.com/photo-1606293926075-69a00db42a09?auto=format&fit=crop&w=800&q=80",

        "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=80",

        "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80",

        "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80"

    ];

    return (

        <div className="max-w-7xl mx-auto px-8 py-16">

            <div className="text-center mb-12">

                <p className="text-orange-600 font-semibold tracking-widest text-sm">
                    BEAUTIFUL MOMENTS
                </p>

                <h1 className="text-5xl font-bold text-gray-800 mt-4">
                    Diwali Gallery
                </h1>

                <p className="text-gray-500 mt-4">
                    Explore and upload your favourite Diwali pictures and videos.
                </p>

            </div>

            {/* Upload Section */}

            <div className="bg-orange-50 p-8 rounded-xl flex flex-wrap justify-between items-center gap-5 mb-12">

                <div>

                    <h2 className="text-xl font-bold text-gray-800">
                        Upload Your Memories
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Select images and videos from your device.
                    </p>

                </div>

                <div className="flex gap-4 flex-wrap">

                    <label className="bg-orange-600 text-white px-5 py-3 rounded-lg cursor-pointer hover:bg-orange-700">

                        📷 Upload Photos

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImage}
                            className="hidden"
                        />

                    </label>

                    <label className="bg-white border border-orange-500 text-orange-600 px-5 py-3 rounded-lg cursor-pointer hover:bg-orange-100">

                        🎥 Upload Videos

                        <input
                            type="file"
                            accept="video/*"
                            multiple
                            onChange={handleVideo}
                            className="hidden"
                        />

                    </label>

                </div>

            </div>

            {/* Default Gallery */}

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Festival Pictures
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                {defaultImages.map((image, index) => (

                    <div key={index} className="overflow-hidden rounded-xl shadow-sm">

                        <img
                            src={image}
                            alt="Diwali celebration"
                            className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                        />

                    </div>

                ))}

                {images.map((image, index) => (

                    <div key={index} className="rounded-xl overflow-hidden shadow-sm">

                        <img
                            src={image.url}
                            alt={image.name}
                            className="w-full h-64 object-cover"
                        />

                        <p className="text-xs text-gray-600 p-2">
                            {image.name}
                        </p>

                    </div>

                ))}

            </div>

            {/* Video Gallery */}

            <h2 className="text-2xl font-bold text-gray-800 mt-16 mb-6">
                Festival Videos 🎥
            </h2>

            {videos.length === 0 ? (

                <div className="bg-orange-50 text-center p-12 rounded-xl">

                    <p className="text-4xl">🎬</p>

                    <h3 className="text-xl font-bold mt-4">
                        No Videos Uploaded Yet
                    </h3>

                    <p className="text-gray-500 mt-2 text-sm">
                        Upload your Diwali celebration videos to see them here.
                    </p>

                </div>

            ) : (

                <div className="grid md:grid-cols-3 gap-6">

                    {videos.map((video, index) => (

                        <div key={index} className="bg-white shadow rounded-xl p-3">

                            <video
                                src={video.url}
                                controls
                                className="w-full rounded-lg"
                            />

                            <p className="text-sm mt-3 text-gray-600">
                                {video.name}
                            </p>

                        </div>

                    ))}

                </div>

            )}

            <p className="text-xs text-gray-400 mt-5">
                Uploaded files are temporary previews. They will not be saved permanently after refreshing.
            </p>

        </div>

    );

};

export default Gallery;