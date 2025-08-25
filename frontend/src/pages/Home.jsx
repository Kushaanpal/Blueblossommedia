import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Phone, Mail, Instagram, Linkedin, Facebook } from "lucide-react"; // icons

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center text-center px-6">
        {/* Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">
            Grow Your Business with{" "}
            <span className="text-blue-400">BlueBlossom Media</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-300 mb-6">
            {user
              ? `Welcome ${user.name}! Ready to scale your business?`
              : "We provide SEO, Google Ads, and Social Media strategies to help your business stand out."}
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl shadow-lg font-semibold transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { title: "Expert Team", icon: "👩‍💼" },
            { title: "SEO & Google Ads", icon: "📈" },
            { title: "Social Media Growth", icon: "📱" },
            { title: "Brand Strategy", icon: "🚀" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gray-800/70 backdrop-blur-md shadow-lg hover:shadow-xl transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-100">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
            alt="Digital Marketing"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Why Choose <span className="text-blue-400">BlueBlossom Media?</span>
            </h2>
            <p className="text-gray-300 mb-6">
              Our certified digital marketers help businesses grow with
              data-driven strategies, creative campaigns, and powerful analytics.
            </p>
            <button className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-md">
              Work With Us
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our <span className="text-blue-400">Marketing Services</span>
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Search Engine Optimization (SEO)",
              img: "https://images.unsplash.com/photo-1508830524289-0adcbe822b40",
            },
            {
              title: "Google Ads Campaigns",
              img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            },
            {
              title: "Social Media Management",
              img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-gray-800/70 backdrop-blur-md shadow-lg hover:shadow-xl transition"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-100">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-900/70">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Get In <span className="text-blue-400">Touch</span>
          </h2>
          <p className="text-gray-300 mb-10">
            Have questions or want to work with us? Reach out today!
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-8 text-gray-200">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-blue-400" />
              <span>+91 6280224368</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-blue-400" />
              <span>chandisimran047@gmail.com</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-8">
            <a
              href="https://instagram.com/blueblossommedia"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition"
            >
              <Instagram className="w-7 h-7" />
            </a>
            
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
