import React from 'react';

function Footer() {
  return (
    <footer className="flex items-center justify-between text-white">
      <div className="text-base">
        Developed during the training process
      </div>
      <div className="text-base">
        © {(new Date()).getUTCFullYear()} Elizarov Yu. M.
      </div>
    </footer>
  );
}

export default Footer;
