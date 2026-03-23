import React from 'react';
import HeartAnimation from './HeartAnimation';

function App() {
  return (
    <>
      {/* Background Image Wrapper */}
      <div className="background-wrapper">
        <img src="/DSC_8992.JPG" alt="Anniversary Background" className="background-image" />
      </div>

      {/* Blue/Green Gradient Overlay */}
      <div className="background-overlay"></div>

      {/* Raising Hearts Animation */}
      <HeartAnimation />

      {/* Main Content Card */}
      <div className="glass-card">
        <div className="letter-content">
          <h1 className="greeting">Nanna Preethiya Mudhu Radhe🩵,</h1>

          <p>
            Ivathige namma pramakavya shuru aagi 2 varsha aithu🫂. Ee erad varshadhalli eshtella kithadidhivi, jagla aadidhivi, mudhmaadidhivi, preethi maadidhivi. Hinge aata aadkond ondh noor varsha jothege karkond hogbuduu.
          </p>

          <p>
            Ninne nin mele kopa maadkond regaaddhe. I'm sorry mudhumaaa🙇🏻. Naan regaadidhu nin meliro athiyadh preethige, athiyadh kalaji ge. Aa preethi kaalaji na artha maadko peasee🥺.
          </p>

          <p>
            Nange dramatic aagi ella express maadak baralla, adhikke enu helalla. Adhikke neen ene kalsidhru wow, super, adhu idhu antha react maadalla. Adhna neen serious aagi thagondu hingella maadbeda mudhmaa peasee🙏🏻.
          </p>

          <p>
            Ashtondh preethi maadthini mudhma ninna, aadhru ning bari nan thapgale kaansuthalla mudhma😭. Naana athva nin ego na antha andhre yavaglu bari nin ego ne choose maadthiyalla, avagella saithane irthini naanu. Eethara iro prathi kshana nu saavig hathra aago feel aaguthe😭.
          </p>

          <p>
            Nangoskara neen nin ego na just 2 years, 2027 end aago vargu thaalko please🙏🏻🙏🏻🙏🏻. Adh aadhmele namna thadiyor yaaru iralla. Ee vishya, aa vishya aldhe, ella vishyadhallu neen ego athva nanna ondhunne choose maadodhik aagadhu, ondh ondh vishya ego, ondh ondh vishya naanu andhre, it's always your ego, and never me.
          </p>

          <p>
            I love you dhaaaaaaaaaaaaaaaaaaaaaasthi mudhmaaa😚🫂. Please nan negatives ne concentrate maaddhe nan preethi kade nu nodu. Naan yavaglu helohage, nan negatives nodthidhre nan preethi kaansadhe illa ninge. 2 varshadh hindhe Be positive antha helthidhidh neene hinge negatives ne nodthiya yavaglu.
          </p>

          <p>
            Please mudhuma ella sari maaduuu🥺
          </p>

          <div className="sign-off">
            Ninna mudhupa💚
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
