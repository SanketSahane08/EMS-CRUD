import React, { Component } from 'react';

class HeaderComponent extends Component {
  constructor(props) {
    super(props);

    this.state = {};
  }

  render() {
    return (
      <div>
        <style>
          {`
            .navbar {
              animation: slideDown 0.8s ease-in-out;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
              transition: background-color 0.3s ease;
            }

            .navbar:hover {
              background-color: #1a1a1a;
            }

            .navbar-brand {
              font-size: 1.8rem;
              font-weight: bold;
              color: #61dafb !important;
              transition: transform 0.3s ease, color 0.3s ease;
            }

            .navbar-brand:hover {
              transform: scale(1.1);
              color: #21a1f1 !important;
              text-shadow: 0 0 8px rgba(33,161,241,0.8);
            }

            @keyframes slideDown {
              from {
                transform: translateY(-100%);
                opacity: 0;
              }
              to {
                transform: translateY(0);
                opacity: 1;
              }
            }
          `}
        </style>

        <header>
          <nav className="navbar navbar-expand-md navbar-dark bg-dark">
            <div>
              <a href="/" className="navbar-brand">
                BalIntra EMS
              </a>
            </div>
          </nav>
        </header>
      </div>
    );
  }
}

export default HeaderComponent;
