import { useState } from 'react';

const models = [
  { id: 1, name: 'Model 01', emoji: '👩🏻', type: 'Adult' },
  { id: 2, name: 'Model 02', emoji: '👩🏽', type: 'Adult' },
  { id: 3, name: 'Model 03', emoji: '👧🏻', type: 'Child' },
  { id: 4, name: 'Model 04', emoji: '👧🏽', type: 'Child' },
];

const categories = [
  'Saree',
  'Lehenga',
  'Kurti',
  'Gown',   
  'Frock',
  'Blouse',
  'Other',
];

const styles = [
  'Royal',
  'Minimal',
  'Festive',
  'Bridal',
  'Modern',
];

function App() {
  const [age, setAge] = useState('Adult');
  const [category, setCategory] = useState('Saree');
  const [style, setStyle] = useState('Royal');
  const [mode, setMode] = useState('Photography');
  const [model, setModel] = useState(1);
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [message, setMessage] = useState('');
  const [prompts, setPrompts] = useState<{
    photography: string;
    video: string;
  } | null>(null);
  
  const [copied, setCopied] = useState('');

  const filteredModels = models.filter((m) => m.type === age);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setFileName(file.name);
      setMessage('');
    }
  };

  const handleGenerate = () => {
    if (!image) {
      setMessage('Please upload a garment photo first.');
      return;
    }
  
    const photographyPrompt = `
  Create a premium ${style} fashion photography campaign.
  
  Garment category: ${category}
  Target model: ${age}
  Selected model: Model ${model}
  
  Use the uploaded garment photo as the primary reference.
  
  IMPORTANT GARMENT PRESERVATION RULES:
  - Preserve the original garment design.
  - Maintain original colours and fabric texture.
  - Preserve embroidery, zari and borders.
  - Do not change neckline or sleeve design.
  - Do not invent additional patterns.
  - Keep the garment visually faithful to the reference.
  
  Create professional luxury boutique advertising photography.
  Use elegant lighting and a premium fashion campaign background.
  `;
  
    const videoPrompt = `
  Create a cinematic boutique fashion advertisement.
  
  Style: ${style}
  Garment: ${category}
  Target model: ${age}
  Selected model: Model ${model}
  
  Use the uploaded garment image as the visual reference.
  
  Preserve the original garment colours, embroidery,
  zari, borders, neckline, sleeves and fabric texture.
  
  Show elegant natural model movements.
  Use cinematic camera movement and premium lighting.
  Create a luxury fashion advertising atmosphere.
  Do not redesign or alter the garment.
  `;
  
    setPrompts({
      photography: photographyPrompt,
      video: videoPrompt,
    });
  
    setMessage('Your AI campaign prompts are ready!');
  };

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #100d14; }
        button, select { font: inherit; }
        .app {
          min-height: 100vh;
          background: #100d14;
          color: #fff;
          font-family: Arial, sans-serif;
          padding-bottom: 50px;
        }
        .topbar {
          padding: 20px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #302638;
          background: #17121c;
        }
        .brand { font-size: 22px; font-weight: 800; }
        .brand span { color: #d7a5ff; }
        .badge {
          color: #d7a5ff;
          border: 1px solid #70478c;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 12px;
        }
        .hero {
          text-align: center;
          padding: 45px 15px 30px;
        }
        .hero h1 { font-size: clamp(28px, 6vw, 43px); margin: 0 0 12px; }
        .hero h1 span { color: #d7a5ff; }
        .hero p { color: #aaa0b2; line-height: 1.6; }
        .container { max-width: 850px; margin: auto; padding: 0 16px; }
        .card {
          background: #1b1521;
          border: 1px solid #382b42;
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 18px;
        }
        .heading { font-size: 18px; font-weight: 700; margin-bottom: 7px; }
        .sub { color: #a99eaf; font-size: 13px; margin-bottom: 18px; }
        .upload {
          border: 2px dashed #76538a;
          background: #21192a;
          border-radius: 14px;
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          text-align: center;
          padding: 15px;
          cursor: pointer;
          overflow: hidden;
        }
        .upload img { max-width: 100%; max-height: 260px; object-fit: contain; border-radius: 10px; }
        .upload-icon { font-size: 38px; margin-bottom: 10px; }
        .upload strong { color: #e0b9ff; }
        .upload small { color: #a99eaf; margin-top: 8px; }
        .hidden { display: none; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .option {
          background: #241c2b;
          border: 1px solid #45364e;
          border-radius: 12px;
          color: white;
          padding: 13px 8px;
          cursor: pointer;
        }
        .option.active {
          border: 1px solid #d7a5ff;
          background: #392548;
          color: #e5c8ff;
        }
        .models { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .model {
          border: 1px solid #45364e;
          background: #241c2b;
          color: white;
          border-radius: 12px;
          padding: 14px 5px;
          cursor: pointer;
          text-align: center;
        }
        .model.active { border: 2px solid #d7a5ff; background: #392548; }
        .model-emoji { font-size: 34px; display: block; margin-bottom: 8px; }
        .model small { color: #b9adbf; font-size: 11px; }
        .select {
          width: 100%;
          background: #241c2b;
          border: 1px solid #51405b;
          color: white;
          padding: 14px;
          border-radius: 10px;
          margin-top: 10px;
        }
        .generate {
          width: 100%;
          padding: 17px;
          background: linear-gradient(100deg, #9c58c5, #d49af2);
          border: none;
          color: #170e1d;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
        }
        .message {
          color: #e5c8ff;
          background: #30203c;
          padding: 13px;
          border-radius: 10px;
          margin-top: 15px;
          line-height: 1.5;
          font-size: 13px;
        }
        .footer { text-align: center; color: #82788a; font-size: 12px; padding: 25px; }
        @media (max-width: 500px) {
          .topbar { padding: 17px 14px; }
          .brand { font-size: 18px; }
          .card { padding: 17px; }
          .models { grid-template-columns: repeat(2, 1fr); }
          .hero { padding-top: 35px; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">✨ Boutique <span>AI Studio</span></div>
        <div className="badge">AI FASHION PLATFORM</div>
      </header>

      <section className="hero">
        <h1>Create <span>Luxury Fashion</span> Ads</h1>
        <p>
          Transform your boutique garments into beautiful
          <br /> fashion photos and promotional videos.
        </p>
      </section>

      <main className="container">

        <section className="card">
          <div className="heading">01. Upload Your Garment</div>
          <div className="sub">Upload a clear photo of your stitched dress.</div>

          <label className="upload" htmlFor="garment">
            {image ? (
              <>
                <img src={image} alt="Uploaded garment" />
                <strong>Change garment photo</strong>
              </>
            ) : (
              <>
                <div className="upload-icon">📸</div>
                <strong>Tap to upload garment photo</strong>
                <small>JPG, PNG or WEBP</small>
              </>
            )}
          </label>

          <input
            id="garment"
            className="hidden"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImage}
          />

          {fileName && <p className="sub">Selected: {fileName}</p>}
        </section>

        <section className="card">
          <div className="heading">02. Select Age Group</div>
          <div className="sub">Choose the model category.</div>

          <div className="grid">
            {['Adult', 'Child'].map((item) => (
              <button
                key={item}
                className={`option ${age === item ? 'active' : ''}`}
                onClick={() => {
                  setAge(item);
                  setModel(item === 'Adult' ? 1 : 3);
                }}
              >
                {item === 'Adult' ? '👩 Adult' : '👧 Child'}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">03. Choose AI Model</div>
          <div className="sub">Select a model for your fashion campaign.</div>

          <div className="models">
            {filteredModels.map((item) => (
              <button
                key={item.id}
                className={`model ${model === item.id ? 'active' : ''}`}
                onClick={() => setModel(item.id)}
              >
                <span className="model-emoji">{item.emoji}</span>
                {item.name}
                <br />
                <small>{item.type} Model</small>
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">04. Garment Category</div>
          <select
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </section>

        <section className="card">
          <div className="heading">05. Choose Your Creation</div>
          <div className="sub">What would you like to create?</div>

          <div className="grid">
            {['Photography', 'Video'].map((item) => (
              <button
                key={item}
                className={`option ${mode === item ? 'active' : ''}`}
                onClick={() => setMode(item)}
              >
                {item === 'Photography' ? '📸 AI Photography' : '🎬 AI Video'}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">06. Campaign Style</div>
          <div className="sub">Select the look for your advertisement.</div>

          <div className="grid">
            {styles.map((item) => (
              <button
                key={item}
                className={`option ${style === item ? 'active' : ''}`}
                onClick={() => setStyle(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">07. Generate Your Creation</div>
          <div className="sub">
            Review your selections and prepare your fashion campaign.
          </div>

          <button className="generate" onClick={handleGenerate}>
            ✨ Generate {mode}
          </button>

          {prompts && (
  <div className="message">
    <h3>AI Photography Prompt</h3>
    <p style={{ whiteSpace: 'pre-wrap' }}>{prompts.photography}</p>
    <button
      className="option"
      onClick={() => {
        navigator.clipboard.writeText(prompts.photography);
        setCopied('Photography prompt copied!');
      }}
    >
      Copy Photography Prompt
    </button>

    <h3>Google Flow Video Prompt</h3>
    <p style={{ whiteSpace: 'pre-wrap' }}>{prompts.video}</p>
    <button
      className="option"
      onClick={() => {
        navigator.clipboard.writeText(prompts.video);
        setCopied('Video prompt copied!');
      }}
    >
      Copy Video Prompt
    </button>
    {copied && <p>{copied}</p>}
  </div>
)}
          {message && <div className="message">{message}</div>}
        </section>

      </main>

      <footer className="footer">
        Boutique AI Studio · Made for Fashion Businesses ❤️
      </footer>
    </div>
  );
}

export default App;