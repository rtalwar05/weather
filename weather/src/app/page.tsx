
export default function Home() {
  return (
    <div>
    <h1 className = "text-2xl font-semibold p-4 m-2 text-center bg-purple-300"> What is the Weather Today? </h1>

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
        <button className="ml-2 bg-purple-500 text-white rounded p-2">Get Weather</button>
      </div>
      </div>
    </div>

  );
}
