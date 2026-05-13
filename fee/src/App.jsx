import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <section id="header">
        <a href="#">
          <img
            src="images/finallogo.svg"
            class="logo"
            alt=""
            style={{width: "40px", height: "40px"}}
          />
        </a>
        <div id="menu-toggle">
          <i class="fas fa-bars"></i>
        </div>
        <div>
          <ul id="navbar">
            <li><a href="index.html">Home</a></li>
            <li><a href="#product1">Shop</a></li>
            <li><a href="#update-news">Blog</a></li>
            <li><a href="About.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><i class="fa-solid fa-magnifying-glass"></i></li>
            <li><a href="cart.html"><i class="fas fa-shopping-cart"></i></a></li>
            <li id="uname"><a href="login.html"><i class="fas fa-user"></i> Login</a></li>
          </ul>
        </div>
      </section>


    <div class="container">
        <div class="d1">
            <img src="images/HeadphonesWireless.jpg" alt="Amiron wireless headphones"/>
        </div>
        <div class="d2">
            <div class="d2-1">
                <h2> boAt Nirvana ion </h2>
                <p>High-end Tesla Bluetooth® headphones with sound personalization (closed)</p>
            </div>
            <br/>
            <div class="d2-2"><a href="billingForm.html"><button>Buy Now</button></a></div>
            <br/><br/>
            <div class="d2-3">Product Features</div>
            <ul>
                <li>Circumaural headphones with optimum sound quality (Qualcomm® aptX™ HD und AAC - plus aptX™ LL)</li>
                <li>Attention to Detail with Mimi Sound Personalization for an individual listening experience with the MIY App</li>
                <li>Touchpad control and more than 30 hours battery life</li>
                <li>Unique wearing comfort</li>
                <li>Made in Germany</li>
            </ul>
            <div class="d2-4">
                <p>Discover now the Amiron wireless copper!</p>
            </div>
        </div>
    </div>

    <div class="banner1">
        <img src="images/Amiron.webp" alt=""/>
    </div>

    <div class="info">
        <center>
            <h1>
                room to move
            </h1>
            <div class="sub1">
            <p>Home has always been considered the ideal place to experience your music. Now with the Amiron wireless, your music has the space to reach its full potential
            and follow you wherever you go. Without cables. With 
            best sound quality.</p>
            </div>
        </center>
    </div>

    <div class="banner2">
        <img src="images/Amiron2.webp" alt=""/>
    </div>

    <div class="info">
        <center>
            <h1>
                legendary Sound
            </h1>
            <div class="sub1">
            <p>The music that moves you deeply can finally move with you. Every room comes alive with the mind-blowing wealth of detail thanks to our legendary Tesla technology. No two seconds pass after the comfortable pads have enveloped your ears before you are immersed in the captivating spacious and realistic sounds produced by the Amiron wireless – from deep and precise basses to equally full and natural mids, through to silky-clear highs.</p>
            </div>
        </center>
    </div>

    <div class="faq">
        <div class="heading">
            <h3>
                Any Questions left?
            </h3>
        </div>
    
        <div class="que1">
            <div class="question">
                <p onclick="toggleFAQ(this)">
                    With which devices is Amiron wireless compatible?
                </p>
                <button onclick="toggleFAQ(this)" class="toggleBtn">
                    <span class="material-symbols-outlined">add</span>
                </button>
            </div>
            <span class="more" style={{display: "none"}}>
                You can connect Amiron wireless to any smartphone or tablet that supports Bluetooth from Version 2.1.
                <br/><br/>
                The following features are required for connection to laptop or desktop computers:
                <br/><br/>
                - For audio playback: support for Bluetooth® A2DP and AVRCP profiles.<br/>
                - Headset with microphone function: support for Bluetooth® HFP profile.
            </span>
        </div>
    
        <div class="que1">
            <div class="question" >
                <p onclick="toggleFAQ(this)">
                    How many devices can be connected to the Amiron wireless at the same time (multipoint operation)?
                </p>
                <button onclick="toggleFAQ(this)" class="toggleBtn">
                    <span class="material-symbols-outlined">add</span>
                </button>
            </div>
            <span class="more" style="display: none;">
                The Amiron wireless can be paired with up to 8 devices with Bluetooth®.
                <br/> Active connections can be established with up to two devices at a time.
                <br/> Please note that music shall be played on one device only, with the other device in "pause" mode, in order to enable an uninterrupted wireless transmission. Phone operation has priority over playback of music; i.e., playback of music is interrupted during phone calls.
            </span>
        </div>
    
        <div class="que1">
            <div class="question">
                <p onclick="toggleFAQ(this)">
                    What is the difference between Amiron wireless and Amiron wireless copper?
                </p>
                <button onclick="toggleFAQ(this)" class="toggleBtn">
                    <span class="material-symbols-outlined">add</span>
                </button>
            </div>
            <span class="more" style="display: none;">
                The legendary sound of the Amiron wireless is now complemented by its visual perfection: the Amiron wireless is also available as the Amiron wireless copper in a copper color variant. There is no technical difference between the two models.
                <br/><br/> Versatile, extraordinary and vibrant: Copper has stood for innovation for centuries and is still admired today for its beauty and unique play of colors. No wonder copper is also a popular natural material among designers and trendsetters. 
                <br/><br/>Both versions can be used with our MIY App - MOSAYC - Attention to Detail with Mimi Sound Personalization and thus be adapted to the user's own hearing ability.
            </span>
        </div>
    </div>

    <footer>
        <div class="footer-container">
          <div class="footer-section about">
            <h3>About Us</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Necessitatibus a facere mollitia soluta tenetur esse! Earum quas
              nostrum hic similique!
            </p>
            <div class="social-icons">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-youtube"></i></a>
            </div>
          </div>
          <div class="footer-section support">
            <h3>Support</h3>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Help</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section shop">
            <h3>Shop</h3>
            <ul>
              <li><a href="#">Headphones</a></li>
              <li><a href="#">Earbuds</a></li>
              <li><a href="#">Speakers</a></li>
              <li><a href="#">Laptops</a></li>
            </ul>
          </div>
          <div class="footer-section contact">
            <h3>Contact Us</h3>
            <p><i class="fa-solid fa-phone"></i> +91 124 567 8900</p>
            <p><i class="fas fa-envelope"></i> knowmore@email.com</p>
          </div>
        </div>
        <div class="footer-bottom">
          <center><p>&copy; 2024 Electronics. All Rights Reserved.</p></center>
        </div>
      </footer>
    </>
  )
}

export default App;
