import logo from '../../assets/images/logo.webp';
import mascots from '../../assets/images/mascots.webp';
import './Art.css';

export default function Art() {
  return (
    <div className="art">
    <img className="logo" src={logo} alt="JuanCast" />
    <img id="mascots" src={mascots} width="1000" height="896"
    alt="JuanCast star and sun mascots in hard hats, holding tools and a JuanCast sack" />
    </div>
  );
}
