import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-12 pt-10 pb-6 bg-white text-nike-gray-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h5 className="text-sm font-semibold mb-4 text-nike-black">Resources</h5>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-nike-black" href="#">Gift Cards</a></li>
              <li><a className="hover:text-nike-black" href="#">Find a Store</a></li>
              <li><a className="hover:text-nike-black" href="#">Membership</a></li>
              <li><a className="hover:text-nike-black" href="#">Nike Journal</a></li>
              <li><a className="hover:text-nike-black" href="#">Site Feedback</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold mb-4 text-nike-black">Help</h5>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-nike-black" href="#">Get Help</a></li>
              <li><a className="hover:text-nike-black" href="#">Order Status</a></li>
              <li><a className="hover:text-nike-black" href="#">Shipping and Delivery</a></li>
              <li><a className="hover:text-nike-black" href="#">Returns</a></li>
              <li><a className="hover:text-nike-black" href="#">Order Cancellation</a></li>
              <li><a className="hover:text-nike-black" href="#">Payment Options</a></li>
              <li><a className="hover:text-nike-black" href="#">Gift Card Balance</a></li>
              <li><a className="hover:text-nike-black" href="#">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold mb-4 text-nike-black">Company</h5>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-nike-black" href="#">About Nike</a></li>
              <li><a className="hover:text-nike-black" href="#">News</a></li>
              <li><a className="hover:text-nike-black" href="#">Careers</a></li>
              <li><a className="hover:text-nike-black" href="#">Investors</a></li>
              <li><a className="hover:text-nike-black" href="#">Purpose</a></li>
              <li><a className="hover:text-nike-black" href="#">Sustainability</a></li>
              <li><a className="hover:text-nike-black" href="#">Accessibility</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold mb-4 text-nike-black">Promotions &amp; Discounts</h5>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-nike-black" href="#">Student</a></li>
              <li><a className="hover:text-nike-black" href="#">Military</a></li>
              <li><a className="hover:text-nike-black" href="#">Teacher</a></li>
              <li><a className="hover:text-nike-black" href="#">First Responders &amp; Medical Professionals</a></li>
              <li><a className="hover:text-nike-black" href="#">Birthday</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-nike-gray-500">
          <div className="mb-3 md:mb-0">© 2025 Nike, Inc. All Rights Reserved</div>

          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-nike-black" href="#">Guides</a>
            <a className="hover:text-nike-black" href="#">Terms of Sale</a>
            <a className="hover:text-nike-black" href="#">Terms of Use</a>
            <a className="hover:text-nike-black" href="#">Nike Privacy Policy</a>
            <a className="hover:text-nike-black" href="#">Your Privacy Choices</a>
            <a className="hover:text-nike-black" href="#">CA Supply Chains Act</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
