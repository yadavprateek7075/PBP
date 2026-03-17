import React, { useRef, useEffect } from 'react';
import './Story.css';
// ... import photo and music files ...

import cardPhoto1 from '../assets/cardPhoto1.JPG'; 
import cardPhoto2 from '../assets/cardPhoto2.JPG';
import cardPhoto3 from '../assets/cardPhoto3.MP4'; 
import cardPhoto4 from '../assets/cardPhoto4.JPG'; 
import cardPhoto5 from '../assets/cardPhoto5.JPG'; 
import cardPhoto6 from '../assets/cardPhoto6.JPG'; 
import cardPhoto7 from '../assets/cardPhoto7.JPG'; 
import cardPhoto8 from '../assets/cardPhoto8.JPG'; 
import cardPhoto9 from '../assets/cardPhoto9.JPG'; 
import cardPhoto10 from '../assets/cardPhoto10.JPG'; 
import cardPhoto11 from '../assets/cardPhoto11.JPG'; 
import cardPhoto12 from '../assets/cardPhoto12.jpg';
import cardPhoto13 from '../assets/cardPhoto13.jpg'; 
import cardPhoto14 from '../assets/cardPhoto14.jpg'; 
import cardPhoto15 from '../assets/cardPhoto15.jpg'; 
import cardPhoto16 from '../assets/cardPhoto16.jpg'; 
import cardPhoto17 from '../assets/cardPhoto17.jpg'; 
import cardPhoto18 from '../assets/cardPhoto18.jpg'; 
import cardPhoto19 from '../assets/cardPhoto19.jpg'; 
import cardPhoto20 from '../assets/cardPhoto20.jpg'; 
import cardPhoto21 from '../assets/cardPhoto21.jpg'; 
import cardPhoto22 from '../assets/cardPhoto22.jpg';
import cardPhoto23 from '../assets/cardPhoto23.jpg'; 
import cardPhoto24 from '../assets/cardPhoto24.jpg'; 
import cardPhoto25 from '../assets/cardPhoto25.jpg'; 
import cardPhoto26 from '../assets/cardPhoto26.JPG'; 
import cardPhoto27 from '../assets/cardPhoto27.jpg'; 
import cardPhoto28 from '../assets/cardPhoto28.jpg'; 
import cardPhoto29 from '../assets/cardPhoto29.jpg'; 


import backgroundMusic from '../assets/romantic-bgm.mp3';




const storyData = [
    { 
        id: 1, 
        title: "Toh Suru Krte Hain", 
        photo: cardPhoto1, 
        type: 'image',
        text: "Jis Din Hum Mile The, Us Din Toh Maine Dhyaan Dekha Nhi Tha, Pr Haa Feel Jarur Hue The Tum. Aur Whi se Suru Hua Sab."  
    },
    { 
        id: 2, 
        title: "This Is The Girl",  
        photo: cardPhoto2, 
        type: 'image',
        text: "Tumhari Yeh Photo Thi Joh maine dekhi thi aur off course main toh dekh kr bhot hi jyada kho gya tha kyuki i just loved this photo aur haa phli photo thi joh mere pass save thi mere phone mein aur main isko itni baar dekha tha na." 
    },
    { 
        id: 3, 
        title: "Flex Krte Hue Khudko", 
        photo: cardPhoto3, 
        type: 'video', 
        text: "Tujhe yaad h tumne dikhayi thi yeh video mujhe, aur main toh bas dekhta hi reh gya tha, aur sochta raha tha ki yeh ladki kitni khoobsurat hai." 
    },
    { 
        id: 4, 
        title: "The Cutest and The Happiest One", 
        photo: cardPhoto4, 
        type: 'image',
        text: "Yrr yeh pic dekh kr na main hmesha mtlb sachi mein hmesha khush hojata hu kyuki tum itni cute lag rhi hoti ho isme." 
    },
    { id: 5, title: "Again on Track", photo: cardPhoto5, type: 'image', text: "Tumko toh yaad hoga yeh wala time academy ka, ohh yrr kya time tha woh hum dono milne k liye subah subah kitna jldi aate the ghr se ki bas time mil jaega akele aur yeh pic yaad h rohit ne li thi aur tumko kitna sharma rhi thi click krate time aur hasi hi nhi ruk rhi thi hmari." },
    { id: 6, title: "First Date", photo: cardPhoto6, type: 'image', text: "Yeahhhhhhhhhhhhh, Hmari phli baar date, joh humne yeh Mad o'ver Spices mein phli baar akele ki thi aur tum mujhe yaad h haircut kra kr aayi thi, yrr tumhare na baal sahi mein bhot hadd mein ache h aur haircut k baad aur nikhar aate h yrr us din bhi vse hi aur aaj bhi jab bhi krati ho, aur yeh din bhi bhot acha tha yrr akele saath gye the enjoy kiya humne. I loved that day." },
    { id: 7, title: "New Chapter", photo: cardPhoto7, type: 'image', text: "OMG! Same College Mil gya, pr afsos same Course nhi liya, Pr haa khhushi bhot thi us time bhi ki 3 saal saath rhne ka mauka mil gya atleast alg nhi hue aur haa starting year thoda muskil tha humare liye kyuki maine gadbad ki thi pr haa saath rhe aur nikal aaye us time hmesha k tarah." },
    { id: 8, title: "Flower on Flower", photo: cardPhoto8, type: 'image', text: "Btao koi bata skta h ki real flower konsa h?? woh joh ear pr h ya joh mere right mein h??" },
    { id: 9, title: "Enjoyments", photo: cardPhoto9, type: 'image', text: "Yrrr maja aaya tha na is din?? h na?? kitne mje kiye the humne skyjumper mein aur kitna koode the waha bilkul hi thak kr aaye the bhot mja kiya yrrrr phli baar maine experience kiya tha woh bhi tumhare saath. I love you bubbu." },
    { id: 10, title: "The Artist", photo: cardPhoto10, type: 'image', text: "Kalakaari dekho inki, madam ji ne humko chup kra kr humko hi flower pot bana diya. Haa tumhari khushi k liye kuch bhi madam ji." },
    { id: 11, title: "Matching Matching", photo: cardPhoto11, type: 'image', text: "Dekho dekho mere shoes jyada white h. Raani ji ko aise photo chahiye thi us din aur size bhi pta lg gya kitni tingi si ho." },
    { id: 12, title: "Flower to The Most Beautiful Flower", photo: cardPhoto12, type: 'image', text: "Humne apni flower ko flower diya h ache h na dono flowers? yrr kitni cute lg rhi ho aur kitni pyaari bilkul woh flower k tarah hi ho. Dekhlo main bhi tumko flowers deta hu."},
    { id: 13, title: "Movie Time", photo: cardPhoto13, type: 'image', text: "Yrr tumhare saath movie dekhne ka mja hi alg h bas kya btau bhot hi sukoon aur interesting lgti h fir saari movies. I always love you and your Company." },
    { id: 14, title: "Sleeping Beauty", photo: cardPhoto14, type: 'image', text: "Maharaani ji thak kr humare upr hi sogyi h aur ab uth rhi h jab mehsoos hua ki photo le rha hu main. Aree haa yrr tum na sote hue sahi mein bhot cute lgti ho." },
    { id: 15, title: "Freshers Party", photo: cardPhoto15, type: 'image', text: "Yeh humari second freshers thi aur phle waali se toh main kaafi seekh kr aaya tha ki tumko paresaan nhi krna h apni harkaton se. I think ki yeh meri aur tumhari phli party thi jismein humne bhot ache enjoy kiya tha." },
    { id: 16, title: "Ras Gulla", photo: cardPhoto16, type: 'image', text: "Yaad h is din tumko ras gulla khaane ka kitna mann ho rha tha aur fir hum dmart gye the aur chips aur rasgulle laake wha kahi pass k bus stop pr baith kr khaa rhe the." },
    { id: 17, title: "Second Diwali Celebrations", photo: cardPhoto17, type: 'image', text: "Yrr mujhe abhi tak yaad h tumne subah aane se phle mujhe apne paero ki photo leke bheji aur main tumhari woh aadhi pic dekh kr hi sochne lga tha yrr yeh itni sundar ban kr aane waali h aur main bhot kho gya tha literally jab tum aaye na bhot hadd mein sundar bhot khoobsurat." },
    { id: 18, title: "Study Time", photo: cardPhoto18, type: 'image', text: "Yeh h madam ji ki secret place to study for exams. Yha madam ji k pass sab facilities hoti h jaise ki khana, Teacher(Main),...... aur kya chahiye hoga main hu toh." },
    { id: 19, title: "Happy Octopus", photo: cardPhoto19, type: 'image', text: "Yeh maine diya tha tumko jab tum bhot udaas the aur main tumko khush krne k liye kuch soch rha ki kaise tumko apni presence feel krau tab mujhe hua ki tumko toy bhejta hu taaki tumko usmein main feel ho saku." },
    { id: 20, title: "Holi", photo: cardPhoto20, type: 'image', text: "Apne rang mein mujhe bhi rang liya." },
    { id: 21, title: "Valentines Day", photo: cardPhoto21, type: 'image', text: "Tum meri hi valentine rhne wali ho hmesha k liye thik h na? meri hi rhna aur aise hi love dunga aapko jaise is picture mein." },
    { id: 22, title: "Sukoon at Sukhna", photo: cardPhoto22, type: 'image', text: "Yrr yeh lake aur tum dono sukoon na double hojata h literally, joh hi araam milta h aur shaanti woh joh thakaan se dur hona chahu na toh tum aur yeh jgah." },
    { id: 23, title: "Zudio Heaven", photo: cardPhoto23, type: 'image', text: "Madam ji ko shopping bhot pyaari h aur main bhi toh humko bhi kheech laaye apne saath shopping k liye." },
    { id: 24, title: "Last Freshers", photo: cardPhoto24, type: 'image', text: "Oye yrrr tum joh classy lg rhi thi us din yrrr hadd mein aur hot bhi bhot jyada main toh bilkul hi ghoom jaata hu dekhte hi. Acha vse dekho main tumko apne ishaaro pr nacha rha hu." },
    { id: 25, title: "Ending of a Good Night", photo: cardPhoto25, type: 'image', text: "Kya time hota h woh raat ka aur tum saaath mein bhot hi acha feel hota h bas tumhare saath dekhu upr laet kr mera bhot mann h ki woh time aaye main bhot wait kr rha hu us time ka." },
    { id: 26, title: "Heavy Rider", photo: cardPhoto26, type: 'image', text: "Yeh h meri best friend activa, vse humari madam ji bhot acha chlati h activa bhot jyada acha aur main bhot proud feel krta hu pta iske liye bhot jyada, phli baar dar lga tha pr uske baad toh main bilkul tnsn free hoke aata hu mujhe pta h tum chla rhi ho kyuki." },
    { id: 27, title: "Diwali aur meri Fuljhadi", photo: cardPhoto27, type: 'image', text: "lg rhe h na hum husband wife??? h na?? bilkul aise hi tumhare saath end tak rhna h yrr tum meri wifey bano aur main tumhari care kru hmesha. Aree haa aur tum toh kya hi lg rhe the mtlb sahi mein koi apsara aagyi ho jaise. yrr yeh suit ka life ka life jyada nhi tha pr isne apna kaam krdiya tha pura main toh aaj bhi yaad krta hu na toh bas chup hojata hu tumhari sundarta k wjah se." },
    { id: 28, title: "Chunni Pic", photo: cardPhoto28, type: 'image', text: "Madam ji humko hmesha aise hi rkhna haa pyaar se choopa kr." },
    { 
        id: 29, 
        title: "I Love You The Most", 
        photo: cardPhoto29, 
        type: 'image',
        text: "Bubbu you are my love and just want to say I love you the most in this world and always will. You are my everything and I can't imagine my life without you. Thank you for being my partner, my best friend, and my soulmate. I promise to love you, cherish you, and support you through all of life's ups and downs. You mean the world to me, bubbu. Always With you Everytime." 
    }
];




function Story() {
  const audioRef = useRef(null);
  const galleryRef = useRef(null); // NEW: Ref for controlling scroll
  
  // Create refs for each story section
  const sectionRefs = useRef([]);
  sectionRefs.current = [];

  const handlePlayMusic = () => {
    // ... (music toggle logic) ...
    if (audioRef.current.paused) {
        audioRef.current.play();
    } else {
        audioRef.current.pause();
    }
  }

  // Function to add refs to the array
  const addToRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };
  
  // NEW: Navigation Function (uses scrollBy)
  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      // Scroll by 80% of the container width (matches the card width)
      const scrollAmount = galleryRef.current.clientWidth * 0.8; 
      
      if (direction === 'left') {
        galleryRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };


  useEffect(() => {
    // 1. Audio Auto-Play Logic (kept for completeness)
    const playPromise = audioRef.current.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log("Audio play blocked by browser. User must click to enable.");
      });
    }

    // 2. Intersection Observer Logic for Scroll Animation
    // NOTE: This will now observe elements entering the viewport horizontally!
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // When the element enters the viewport, add the 'visible' class
            entry.target.classList.add('visible');
            // Optionally stop observing after it's visible once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // Options: trigger the animation when 20% of the element is visible
        threshold: 0.2, 
      }
    );

    // Attach the observer to all story sections
    sectionRefs.current.forEach(section => {
      if (section) {
        observer.observe(section);
      }
    });

    // Cleanup function for the observer
    return () => {
      sectionRefs.current.forEach(section => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []); // Run only once on mount

  return (
    <div className="story-container">
      <h1 className="story-heading">Our Journey Together 💖</h1>
      
      <audio ref={audioRef} loop muted={false}> 
        <source src={backgroundMusic} type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>
      <button onClick={handlePlayMusic} className="music-toggle-button">
        🎶 Toggle Music
      </button>

      {/* --- LEFT BUTTON --- */}
      <button className="nav-button left" onClick={() => scrollGallery('left')}>
        &lt;
      </button>

      {/* --- RIGHT BUTTON --- */}
      <button className="nav-button right" onClick={() => scrollGallery('right')}>
        &gt;
      </button>

      {/* Attach the galleryRef here */}
      <div ref={galleryRef} className="story-gallery"> 
        
        {/* --- DYNAMIC CARD GENERATION for 29 Cards --- */}
        {storyData.map((story, index) => (
          <section 
            key={story.id} 
            ref={addToRefs} 
            // Alternate background color for visual separation
            className={`story-section ${index % 2 === 1 ? 'story-section-alt' : ''}`}
          >
            <h2>{story.title}</h2>
            
                {/* --- WRAPPER FOR ALIGNMENT AND SCALING --- */}
                <div className="media-wrapper">
                    {story.type === 'video' ? (
                        <video 
                            src={story.photo} 
                            alt={story.title} 
                            className="couple-photo story-photo" 
                             
                            loop 
                            muted 
                            autoPlay
                        >
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <img 
                            src={story.photo} 
                            alt={story.title} 
                            className="couple-photo story-photo" 
                        />
                    )}
                </div>
                {/* ---------------------------------- */}
            
            <p>{story.text}</p>
          </section>
        ))}
      </div>

      <blockquote className="romantic-quote">
        “And this is just the beginning of forever…”
      </blockquote>
    </div>
  );
}

export default Story;