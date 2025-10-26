import React, { useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Coffee } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import emailjs from "emailjs-com";

const Navbar = () => {
  const location = useLocation();

  const pages = [
    { name: "OUR STORY", path: "/" },
    { name: "MENU", path: "/menu" },
    { name: "FIND A STORE", path: "/find-store" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <nav className="flex justify-between items-center px-8 md:px-14 py-4 border-b border-gray-300 bg-[#f7f4e9] font-barlow">
    
    <img
      src=""
      className="h-10 w-auto object-contain"
    />

      <ul className="flex justify-between w-[100%] text-base font-semibold text-[#3a3a3a]">
        {pages.map((page) => (
          <li key={page.path} className="relative flex flex-col items-center">
            <Link
              to={page.path}
               className={`hover:text-[#b1755c] transition-colors no-underline ${
                location.pathname === page.path ? "text-[#b1755c]" : ""
              }`}
              style={{ color: location.pathname === page.path ? "#b1755c" : "#000" }}
            >
              {page.name}
            </Link>

            {location.pathname === page.path && (
              <motion.div
                layoutId="coffeeIndicator"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="mt-1"
              >
                <Coffee size={12} color="#b1755c" />
              </motion.div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};


<nav className="flex items-center justify-between px-12 py-4 bg-[#f6f3ea]">
  <div className="flex items-center space-x-4">
    <img src="/logo.png" alt="Keoffee Logo" className="h-10" />
  </div>
  <ul className="flex space-x-16 text-sm font-medium text-gray-800">
    <li><a href="#our-story" className="hover:underline">OUR STORY</a></li>
    <li><a href="#menu" className="hover:underline">MENU</a></li>
    <li><a href="#find-store" className="hover:underline">FIND A STORE</a></li>
    <li><a href="#contact" className="hover:underline">CONTACT US</a></li>
  </ul>
</nav>


const OurStory = () => (
  <section className="bg-[#FAF5EE] min-h-screen flex flex-col items-center justify-center text-center px-6 py-16">
    <img
      src="https://cdn.corenexis.com/files/b/4635692168.jpg"
      className="max-w-3xl rounded-lg shadow-md mb-10"
      alt="Our Story"
    />

    <h2 className="text-2xl font-bold mb-6 text-gray-800">Our Story</h2>

    <div className="max-w-3xl text-gray-800 text-center">
      <p className="font-bold leading-snug mb-4">
        <strong>In 2024, a dream came to life with the opening of Keoffe. The scent of freshly
        brewed <br /> coffee filled the air as customers stepped in. Word spread quickly, and
        within the same year, <br /> Keoffe grew to five thriving locations.</strong>
      </p>

      <p className="font-bold leading-snug">
        <strong>A long-held dream had turned into reality, <br />
        and Keoffe was just beginning its journey.</strong>
      </p>
    </div>
  </section>
);


const Menu = () => (
  <div className="bg-[#f7f4e9] min-h-screen flex flex-col items-center py-16 font-barlow">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
      {[
        { name: "Salted Caramel Latte", image: "https://cdn.corenexis.com/files/b/3937374168.png" },
        { name: "Babycino", image: "https://cdn.corenexis.com/files/b/7522744168.png" },
        { name: "Caramel Macchiato", image: "https://cdn.corenexis.com/files/b/3453487168.png" },
        { name: "Mocha Latte", image: "https://cdn.corenexis.com/files/b/7834639168.png" },
        { name: "Cappuccino", image: "https://cdn.corenexis.com/files/b/8227592168.png" },
        { name: "Spanish Latte", image: "https://cdn.corenexis.com/files/b/5323732168.png" },
        { name: "Americano", image: "https://cdn.corenexis.com/files/b/6947115168.png" },
        { name: "White Chocolate Matcha", image: "https://cdn.corenexis.com/files/b/1947972168.png" },
      ].map((item) => (
        <button
          key={item.name}
          className="flex flex-col items-center justify-center bg-[#e9e5db] rounded-3xl p-5 w-36 sm:w-40 md:w-44 shadow-md hover:shadow-lg transition-all duration-300 border border-[#d9d4c8] hover:scale-105 hover:bg-[#f0ede4] cursor-pointer"
          onClick={() => alert(`You clicked ${item.name}`)} // You can replace this with navigation
        >
          <div className="bg-[#f4f2eb] rounded-2xl p-3 flex flex-col items-center justify-center w-full h-44">
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-auto object-contain mb-3"
            />
            <p className="text-xs text-[#2f2f2f] text-center font-semibold">
              {item.name}
            </p>
          </div>
        </button>
      ))}
    </div>

    <div className="flex justify-between w-[10%] text-base font-semibold text-[#3a3a3a]">
      <span className="text-[#b1755c] cursor-pointer">1</span>
      <span className="hover:text-[#b1755c] cursor-pointer">2</span>
      <span className="hover:text-[#b1755c] cursor-pointer">3</span>
    </div>
  </div>
);

const FindStore = () => {
  const stores = [
    { name: "Keoffee - SM Bicutan", link: "https://maps.google.com/?q=SM+Bicutan" },
    { name: "Keoffee - SM Makati", link: "https://maps.google.com/?q=SM+Makati" },
    { name: "Keoffee - SM Mall of Asia", link: "https://maps.google.com/?q=SM+Mall+of+Asia" },
    { name: "Keoffee - Uptown Bonifacio, BGC", link: "https://maps.google.com/?q=Uptown+Bonifacio+BGC" },
    { name: "Keoffee - Ayala Malls Manila Bay", link: "https://maps.google.com/?q=Ayala+Malls+Manila+Bay" },
  ];

  return (
    <div className="bg-[#f7f4e9] min-h-screen flex flex-col items-center justify-center py-20 font-barlow">
      <h2 className="text-6xl font-bold text-[#2f2f2f] mb-6">5</h2>
      <h3 className="text-2xl font-semibold text-[#2f2f2f] mb-10 text-center">
        Stores across the Philippines
      </h3>

      <div className="flex flex-col items-center space-y-4">
        {stores.map((store, index) => (
          <a
            key={index}
            href={store.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg md:text-xl text-[#2f2f2f] hover:text-[#a46b55] font-medium transition-colors duration-200"
          >
            {store.name}
          </a>
        ))}
      </div>
    </div>
  );
};


const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_m8rklo9",
        "template_96aypza",
        form.current,
        "eFQXnAS1rOZrYX_FL" 
      )
      .then(
        () => {
          setStatus("sent");
          e.target.reset();
        },
        (error) => {
          console.error(error);
          setStatus("error");
        }
      );
  };

  return (
    <div className="bg-[#f6f3ea] min-h-screen flex flex-col items-center py-16 px-6 font-barlow">
      <h2 className="text-4xl font-bold text-[#2f2f2f] mb-10">Join Our Keoffee Fam!</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mb-16">
        {[
          {
            title: "Leasing Partners",
            img: "https://cdn.corenexis.com/files/b/9311477168.png",
          },
          {
            title: "General Enquiries",
            img: "https://cdn.corenexis.com/files/b/6954852168.png",
          },
          {
            img: "https://cdn.corenexis.com/files/b/8251968168.jpg",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="rounded-2xl w-64 h-44 object-cover mb-4"
            />
            <h3 className="font-bold text-lg mb-2 text-[#2f2f2f]">
              {item.title}
            </h3>
            <button
              onClick={() =>
                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                })
              }
              className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-full"
            >
              Contact Us
            </button>
          </div>
        ))}
      </div>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex flex-col w-full max-w-md space-y-6 bg-white p-8 rounded-2xl shadow-lg"
      >
        <h3 className="text-2xl font-semibold text-[#2f2f2f] text-center mb-2">
          Send us a message
        </h3>

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87c64]"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87c64]"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows="5"
          className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87c64]"
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-[#b87c64] text-white font-semibold py-3 rounded-md hover:bg-[#a46b55] transition-colors duration-300"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" && (
          <p className="text-green-600 text-center mt-3">
            Message sent successfully!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-center mt-3">
            Oops! Something went wrong. Please try again.
          </p>
        )}
      </form>
    </div>
  );
};


const Footer = () => (
  <footer className="bg-[#b1755c] text-[#000] text-center py-6">
  <p className="text-sm tracking-wide mb-3">FOLLOW US ON</p>
  <div className="flex justify-center gap-6 text-2xl">
    <a
      href="#"
      aria-label="Instagram"
      className="hover:text-[#f7f4e9] text-[#000] duration-200"
    >
      <i className="fa-brands fa-instagram"></i>
    </a>
    <a
      href="#"
      aria-label="Facebook"
      className="hover:text-[#f7f4e9] text-[#000] duration-200"
    >
      <i className="fa-brands fa-facebook-f"></i>
    </a>
  </div>
  <p className="text-xs text-gray-600">
      © {new Date("2024").getFullYear()} Keoffee. All rights reserved.
    </p>
</footer>
);


function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#f7f4e9] font-barlow text-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<OurStory />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/find-store" element={<FindStore />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
