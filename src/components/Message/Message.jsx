import Countdown from '../Countdown/Countdown';
import './Message.css';

export default function Message() {
  return (
    <section className="card">
    <h1>We’re Building <em>JuanCast</em> Version 2.0!</h1>
    <p>Hi EveryJuan! JuanCast is currently undergoing scheduled maintenance to roll out an upgraded experience. Thank you for your patience and continued support—we can't wait to welcome you back!</p>
    <div className="until">
    <span><strong>January 2, 2027 • 12:00 AM PHT</strong> (Philippine Standard Time)</span>
    </div>
      <Countdown />
    </section>
  );
}
