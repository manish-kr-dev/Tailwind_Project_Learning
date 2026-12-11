<<<<<<< HEAD
import ProfileCard from "./components/ProfileCard";
=======
// function App() {
//   return (
//     <div className="text-center mt-10">
//       <h1 className="text-4xl font-bold text-green-600">
//         Hello Tailwind CSS!
//       </h1>
//     </div>
//   )
// }

// export default App

// function App() {
//   return (
//     <div className="bg-gray-100 p-6 rounded-lg shadow-lg">
//       <h1 className="text-2xl font-bold text-blue-600">
//         Welcome to Tailwind
//       </h1>

//       <p className="text-gray-600 mt-3">
//         Learn utility-first CSS.
//       </p>

//       <button className="bg-blue-600 text-white px-5 py-2 rounded-md mt-4">
//         Get Started
//       </button>
//     </div>
//   )
// }

// export default App

import profilePic from "./assets/profile Pic.png";
>>>>>>> ae6a502289f6c605176536d9ffd73879dba6a20a

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
<<<<<<< HEAD
      <ProfileCard />
    </div>
  );
}

export default App;
=======

      <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm text-center">

        <img
          src={profilePic}
          alt="Profile"
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />

        <h1 className="text-2xl font-bold text-gray-800">
          Manish Kumar
        </h1>

        <h2 className="text-lg font-semibold text-blue-600 mt-2">
          Java Full Stack Developer
        </h2>

        <p className="text-gray-500 text-sm mt-3 leading-6">
          Passionate about building modern and responsive
          web applications.
        </p>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-5 hover:bg-blue-700">
          View Profile
        </button>

      </div>
    </div>
  )
}

export default App
>>>>>>> ae6a502289f6c605176536d9ffd73879dba6a20a
