const Footer = () => {
  return (
    <div className="bg-black text-gray-300 px-8 py-12 ">
      <footer className="container mx-auto">
        <div className="grid md:grid-cols-5 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-2">
              CS — Ticket System
            </h3>
            <p className="text-sm">
              A Ticket Management system is a platform that organizes, tracks,
              and handles requests or problems, turning each into a unique
              ticket for faster processing, clear communication, and efficient
              issue resolution across teams.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Company</h4>
            <ul className="space-y-1 text-sm">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-sm">
              <li>Products & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Information</h4>
            <ul className="space-y-1 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Social Links</h4>
            <ul className="space-y-1 text-sm">
              <li><i className="fa-brands fa-x-twitter"></i> @CS — Ticket System</li>
              <li><i className="fa-brands fa-linkedin-in"></i> @CS — Ticket System</li>
              <li><i className="fa-brands fa-facebook-f"></i> @CS — Ticket System</li>
              <li><i className="fa-solid fa-envelope"></i> support@cst.com</li>
            </ul>
          </div>
        </div>
        <div className="text-left md:text-center text-white text-sm mt-8">
          © 2025 CS — Ticket System.
          <br className="block md:hidden" /> All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
