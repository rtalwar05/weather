
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
    <h1 className = "text-3xl p-8 mb-2 text-center font-semibold text-purple-600 bg-purple-300"> What is the Weather Today? </h1>

    <div>
      <p className="text-center text-lg p-4 m-2">
       Enter a city name in the input field below to get the weather and map information.
      </p>
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Enter city name"
          className="border border-gray-300 rounded p-2 w-1/3"
        />
        <button className="ml-2 bg-purple-500 text-white rounded p-2">Get Information</button>
      </div>
      </div>
    </div>

  );
}
