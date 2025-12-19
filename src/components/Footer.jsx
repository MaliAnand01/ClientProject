export default function Footer() {
  return (
    <footer id="contact" className="py-10 border-t">
      <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-600">
        
        <p className="mb-2 font-medium text-jaggery">
          Pongal Delights
        </p>

        <p className="mb-4">
          Handmade festival sweets prepared with tradition and care.
        </p>

        <p>
          📞 Contact us via WhatsApp or phone after placing an order
        </p>

        <p className="mt-4 text-xs">
          © {new Date().getFullYear()} • Made in India 🇮🇳
        </p>

      </div>
    </footer>
  );
}
