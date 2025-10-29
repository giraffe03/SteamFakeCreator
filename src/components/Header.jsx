import danielpic from "../images/daniel-pic.jpg";
import green from "../images/online-green-bar.png";
import exitlogo from "../images/exitlogo4.png";

function Header({ mode }) {
  return (
    <div className="header-container">
        <div className="header-profile-card">
          <div className="header-left-side">
          <div className="image-container">
            <img className="header-image" src={danielpic} />
            <img className="header-image-bar" src={green} />
          </div>
          <div className="header-name-game-card">
            <div className="header-name">agile</div>
            <div className="header-game-name">Dota 2</div>
          </div>
        </div>
        <div className="header-right-side">
          <img className="header-exit-logo" src={exitlogo}/>
        </div>
      </div>
    </div>
  );
}

export default Header;
