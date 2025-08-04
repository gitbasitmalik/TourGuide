import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <Link to="/company" className="hover:text-gray-300">
              Company
            </Link>
            <Link to="/support" className="hover:text-gray-300">
              Support
            </Link>
            <Link to="/legal" className="hover:text-gray-300">
              Legal
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link to="#" className="hover:text-gray-300">
              Facebook
            </Link>
            <Link to="#" className="hover:text-gray-300">
              Twitter
            </Link>
            <Link to="#" className="hover:text-gray-300">
              Instagram
            </Link>
            <Link to="#" className="hover:text-gray-300">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
