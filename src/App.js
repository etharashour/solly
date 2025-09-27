

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Solly from './ethar';
import ProfileCard from './ProfileCard';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TextType from './TextType';
import GlassIcons from './GlassIcons';
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import RollingGallery from './RollingGallery'
import ShinyText from './ShinyText';


const handleAnimationComplete = () => {
  console.log('Animation completed!');
};
const items = [
  { icon: <FaLinkedin />, color: '#0A66C2', label: 'LinkedIn' },
  { icon: <FaGithub />, color: 'black', label: 'GitHub' },
  { icon: <FaInstagram />, color: '#ca4f86ff', label: 'Instagram' },

];
function App() {
  return (
    <div className="App">
      <Solly />

      <header className='App-header'>

        <div className='name-header'>
          <h1 className='name'  >Ethar Ashour</h1>
          <div className='text'>
            <TextType
              text={["software engineer.", "front-end developer. ", "react,typescript."]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
            />

          </div>
        </div>
        <div className='name-img'>
          <BrowserRouter>
            <ProfileCard


              handle=""
              status="Online"
              contactText="contact me"

              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log('Contact clicked')}


            />
          </BrowserRouter>
        </div>
        <div className='aboutme'>
          <ul>
            <li>Frontend Developer passionate about creating modern and user-friendly websites.</li>
            <li>Experienced in HTML, CSS, JavaScript, and React for building interactive interfaces.</li>
            <li>Always eager to learn new technologies and showcase projects on GitHub and Vercel.</li>
          </ul>
        </div>
        <div className='icons'>
          <div style={{ height: '600px', position: 'relative' }}>
            <GlassIcons items={items} className="custom-class" />
          </div>
        </div>

      </header>
      <div className='glassmorphism'>
   

      </div>

      <ShinyText 
  text="A collection of my recent projects." 
  disabled={false} 
  speed={3} 
  className='custom-class' 
/>
        <RollingGallery autoplay={true} pauseOnHover={true} />
    </div>
  );
}

export default App;

