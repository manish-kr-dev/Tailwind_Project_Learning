function ProfileCard() {
  return (
    <div className="bg-white max-w-sm w-full p-8 rounded-2xl shadow-xl text-center">
      {/* Profile Image */}
      <img
        src="/DevProfile.png"
        alt="Developer Profile"
        className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100"
      />

      {/* Name and Designation */}
      <h1 className="text-2xl font-bold text-gray-800">Manish Kumar</h1>

      <h2 className="text-blue-600 font-semibold mt-2">
        Java Full Stack Developer
      </h2>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-6 mt-4">
        Passionate and Enthusiastic software developer interested in creating
        modern, responsive and user-friendly web applications.
      </p>

      {/* Skills */}
      <div className="mt-5">
        <h3 className="text-lg font-bold text-gray-800 mb-3">
          Technical Skills
        </h3>

        <div className="flex flex-wrap justify-center gap-2">
          <span className="bg-blue-100 text-blue-700 px-3 py1 rounded-full text-sm">
            HTML5
          </span>
          <span className="bg-blue-100 text-blue-700 px-3 py1 rounded-full text-sm">
            CSS3
          </span>
          <span className="bg-blue-100 text-green-700 px-3 py1 rounded-full text-sm">
            JavaScript
          </span>
          <span className="bg-blue-100 text-green-700 px-3 py1 rounded-full text-sm">
            React.js
          </span>
          <span className="bg-blue-100 text-orange-700 px-3 py1 rounded-full text-sm">
            Java
          </span>
          <span className="bg-blue-100 text-purple-700 px-3 py1 rounded-full text-sm">
            Spring Boot
          </span>
        </div>
      </div>

      {/* Contact Button */}
      <a
        href="mailto:manishofficial126@gmail.com"
        className="block bg-blue-600 text-white font-semibold py-3 rounded-lg mt-6 hover:bg-blue-700 transition duration-300"
      >
        Contact Me
      </a>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mt-6 text-gray-600">
        <a
          href="https://github.com/manish-kr-dev"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black"
        >
          GitHub
        </a>

        <a
          href="www.linkedin.com/in/manish-kumar-304411394"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export default ProfileCard;