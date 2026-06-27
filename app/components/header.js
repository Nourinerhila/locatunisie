import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-dark text-gray-300 text-xs py-2 px-6 border-b border-gray-800 hidden sm:block">
      <div className="container mx-auto flex justify-between items-center font-menu">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <FaPhoneAlt className="text-primary" /> +216 -- --- ---
          </span>
          <span className="flex items-center gap-1.5">
            <FaEnvelope className="text-primary" /> contact@locatunisie.com
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <FaMapMarkerAlt className="text-secondary" /> <span>Tunisie</span>
        </div>
      </div>
    </header>
  );
}