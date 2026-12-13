import { useState, type ChangeEvent } from 'react';
import './App.css';

type AgeGroup = 'Adult' | 'Teen' | 'Child';
type CreationMode = 'Photography' | 'Video';
type OutputFormat = 'Post' | 'Status';

const models = [
  { id: 1, name: 'Model 01', emoji: '👩🏻', image: '/Model%2001.png', type: 'Adult' },
  { id: 2, name: 'Model 02', emoji: '👩🏻', image: '/Model%2002.png', type: 'Adult' },
  { id: 3, name: 'Model 03', emoji: '👩🏻', image: '/Model%2003.png', type: 'Teen' },
  { id: 4, name: 'Model 04', emoji: '👩🏻', image: '/Model%2004.png', type: 'Teen' },
  { id: 5, name: 'Model 05', emoji: '👧🏻', image: '/Model%2005.png', type: 'Child' },
  { id: 6, name: 'Model 06', emoji: '👧🏻', image: '/Model%2006.png', type: 'Child' },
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

const ageGroups: AgeGroup[] = ['Adult', 'Teen', 'Child'];

const outputFormats: OutputFormat[] = ['Post', 'Status'];

function App() {
  const [age, setAge] = useState<AgeGroup>('Adult');
  const [category, setCategory] = useState('Saree');
  const [style, setStyle] = useState('Royal');
  const [mode, setMode] = useState<CreationMode>('Photography');
  const [format, setFormat] = useState<OutputFormat>('Post');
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

  const aspectRatio =
    format === 'Post'
      ? '4:5 portrait aspect ratio'
      : '9:16 vertical full-screen aspect ratio';

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setFileName(file.name);
      setMessage('');
      setPrompts(null);
    }
  };

  const handleAgeChange = (item: AgeGroup) => {
    setAge(item);

    const firstModel = models.find((m) => m.type === item);

    if (firstModel) {
      setModel(firstModel.id);
    }

    setPrompts(null);
  };

  const handleGenerate = () => {
    if (!image) {
      setMessage('Please upload a garment photo first.');
      return;
    }

    const brandInstructions = `
BRAND IDENTITY - VERY IMPORTANT:

Brand name: RAMYAA COUTURE
Tagline: be beautiful and classy

Display the brand name EXACTLY as:
RAMYAA COUTURE

Display the tagline EXACTLY as:
be beautiful and classy

Use elegant, premium typography.
Do not misspell the brand name.
Do not invent another boutique name.
Do not display any other brand name, logo or watermark.
The brand name must be clearly readable.
`;

    const layoutInstructions =
      format === 'Post'
        ? `
OUTPUT FORMAT: SOCIAL MEDIA POST

Use a ${aspectRatio} canvas.

Create an elegant luxury boutique catalogue layout.

MAIN AREA:
- Show one full-length model wearing the uploaded garment.
- Make the entire outfit clearly visible.
- Keep the model photograph as the main focus.

DETAIL AREA:
Include four separate close-up photographs:
1. Neckline and collar design.
2. Sleeve and hand design.
3. Embroidery and fabric details.
4. Garment border, hemline and pleats.

Arrange the detail photographs neatly beside the main model image.
Use thin elegant borders and premium catalogue styling.
`
        : `
OUTPUT FORMAT: WHATSAPP / INSTAGRAM STATUS

Use a ${aspectRatio} canvas.

Create a premium vertical fashion advertisement.

MAIN AREA:
- Show a full-length model wearing the uploaded garment.
- Keep the entire outfit visible.
- Make the model the main visual focus.

DETAIL AREA:
Include four small, clear garment detail photographs:
1. Neckline and collar design.
2. Sleeve and hand design.
3. Embroidery and fabric details.
4. Garment border, hemline and pleats.

Arrange the details neatly without making the design crowded.
Keep all text inside safe margins.
Make the advertisement suitable for a full-screen mobile status.
`;

    const garmentInstructions = `
UPLOADED GARMENT - STRICT REFERENCE RULES:

Use the uploaded garment photo as the primary visual reference.

- Preserve the original garment design.
- Preserve the original colours.
- Preserve fabric texture and material appearance.
- Preserve embroidery, zari and decorative work.
- Preserve neckline and collar design.
- Preserve sleeve and hand design.
- Preserve borders, hemline and pleats.
- Do not invent additional patterns.
- Do not remove original design details.
- Do not redesign or simplify the garment.
- Do not change the garment into another outfit.

The close-up detail photographs must accurately represent
details visible in the uploaded reference photo.

Do not invent details that are not visible.
`;

    const photographyPrompt = `
Create a premium luxury fashion advertising catalogue
for RAMYAA COUTURE.

CAMPAIGN STYLE: ${style}
GARMENT CATEGORY: ${category}
TARGET AGE GROUP: ${age}
SELECTED MODEL: Model ${model}
OUTPUT FORMAT: ${format}
CANVAS: ${aspectRatio}

${garmentInstructions}

${layoutInstructions}

MODEL PRESENTATION:
Show a graceful, natural and elegant fashion pose.
Use professional fashion photography.
The model must wear the exact uploaded garment.
The garment must be clearly visible from top to bottom.

BACKGROUND:
Use an elegant premium background suitable for a
${style.toLowerCase()} fashion campaign.
Keep the background sophisticated and uncluttered.

${brandInstructions}

FINAL RESULT:
Create a beautiful, high-end boutique advertisement
with one full-length model photograph and four
garment detail photographs.

The garment accuracy and brand spelling are more
important than decorative effects.
`;

    const videoPrompt = `
Create a premium cinematic fashion advertisement
for RAMYAA COUTURE.

CAMPAIGN STYLE: ${style}
GARMENT CATEGORY: ${category}
TARGET AGE GROUP: ${age}
SELECTED MODEL: Model ${model}
OUTPUT FORMAT: ${format}
CANVAS: ${aspectRatio}

${garmentInstructions}

VIDEO DIRECTION:
Show the model wearing the exact uploaded garment.
Begin with a beautiful full-length fashion shot.
Show graceful and natural model movements.
Use gentle cinematic camera movements.
Include close-up shots of:
- Neckline and collar.
- Sleeve and hand design.
- Embroidery and fabric texture.
- Border, hemline and pleats.

Keep the garment clearly visible.
Use elegant lighting and a premium fashion background.
Do not change the original garment design.

${brandInstructions}

Keep the brand name and tagline readable
throughout the final advertising composition.

Create a polished luxury boutique fashion advertisement.
`;

    setPrompts({
      photography: photographyPrompt,
      video: videoPrompt,
    });

    setCopied('');
    setMessage('Your AI campaign prompts are ready!');
  };

  const copyPrompt = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(`${label} copied!`);
    } catch {
      setCopied(
        'Copy unavailable. Please long-press the prompt text to copy.'
      );
    }
  };

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #100d14;
        }

        button, select {
          font: inherit;
        }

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
          gap: 10px;
          border-bottom: 1px solid #302638;
          background: #17121c;
          flex-wrap: wrap;
        }

        .brand {
          font-size: 22px;
          font-weight: 800;
        }

        .brand span {
          color: #d7a5ff;
        }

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

        .hero h1 {
          font-size: clamp(28px, 6vw, 43px);
          margin: 0 0 12px;
        }

        .hero h1 span {
          color: #d7a5ff;
        }

        .hero p {
          color: #aaa0b2;
          line-height: 1.6;
        }

        .container {
          max-width: 850px;
          margin: auto;
          padding: 0 16px;
        }

        .card {
          background: #1b1521;
          border: 1px solid #382b42;
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 18px;
        }

        .heading {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 7px;
        }

        .sub {
          color: #a99eaf;
          font-size: 13px;
          margin-bottom: 18px;
          line-height: 1.5;
        }

        .brand-preview {
          text-align: center;
          padding: 18px;
          border: 1px solid #76538a;
          border-radius: 14px;
          background: #241c2b;
        }

        .brand-preview h2 {
          color: #e5c8ff;
          font-family: Georgia, serif;
          letter-spacing: 2px;
          margin: 0 0 8px;
        }

        .brand-preview p {
          color: #d7a5ff;
          font-style: italic;
          margin: 0;
        }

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
          gap: 8px;
        }

        .upload img {
          max-width: 100%;
          max-height: 260px;
          object-fit: contain;
          border-radius: 10px;
        }

        .upload-icon {
          font-size: 38px;
        }

        .hidden {
          display: none;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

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

        .models {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        .model {
          border: 1px solid #45364e;
          background: #241c2b;
          color: white;
          border-radius: 12px;
          padding: 14px 5px;
          cursor: pointer;
          text-align: center;
        }

        .model.active {
          border: 2px solid #d7a5ff;
          background: #392548;
        }

        .model-emoji {
          font-size: 34px;
          display: block;
          margin-bottom: 8px;
        }

        .model small {
          color: #b9adbf;
          font-size: 11px;
        }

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
          padding: 15px;
          border-radius: 10px;
          margin-top: 15px;
          line-height: 1.5;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .prompt-text {
          white-space: pre-wrap;
          line-height: 1.6;
          color: #e8dcef;
        }

        .copy-button {
          width: 100%;
          margin-top: 10px;
        }

        .footer {
          text-align: center;
          color: #82788a;
          font-size: 12px;
          padding: 25px;
        }

        @media (max-width: 500px) {
          .topbar {
            padding: 17px 14px;
          }

          .brand {
            font-size: 18px;
          }

          .card {
            padding: 17px;
          }

          .models {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero {
            padding-top: 35px;
          }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          ✨ Boutique <span>AI Studio</span>
        </div>
        <div className="badge">AI FASHION PLATFORM</div>
      </header>

      <section className="hero">
        <h1>
          Create <span>Luxury Fashion</span> Ads
        </h1>
        <p>
          Transform your boutique garments into beautiful
          <br />
          fashion photos and promotional videos.
        </p>
      </section>

      <main className="container">

        <section className="card">
          <div className="heading">01. Boutique Brand</div>
          <div className="sub">
            Your boutique identity will be included in campaign prompts.
          </div>

          <div className="brand-preview">
            <h2>RAMYAA COUTURE</h2>
            <p>be beautiful and classy</p>
          </div>
        </section>

        <section className="card">
          <div className="heading">02. Upload Your Garment</div>
          <div className="sub">
            Upload a clear photo of your stitched dress.
          </div>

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

          {fileName && (
            <p className="sub">Selected: {fileName}</p>
          )}
        </section>

        <section className="card">
          <div className="heading">03. Select Age Group</div>
          <div className="sub">
            Choose the target model age group.
          </div>

          <div className="grid">
            {ageGroups.map((item) => (
              <button
                key={item}
                className={`option ${age === item ? 'active' : ''}`}
                onClick={() => handleAgeChange(item)}
              >
                {item === 'Adult'
                  ? '👩 Adult'
                  : item === 'Teen'
                    ? '👩 Teen'
                    : '👧 Child'}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">04. Choose AI Model</div>
          <div className="sub">
            Select a model for your fashion campaign.
          </div>

          <div className="models">
            {filteredModels.map((item) => (
              <button
                key={item.id}
                className={`model ${model === item.id ? 'active' : ''}`}
                onClick={() => {
                  setModel(item.id);
                  setPrompts(null);
                }}
              >
                {item.image ? (
  <img
    src={item.image}
    alt={item.name}
    className="model-photo"
  />
) : (
  <span className="model-emoji">{item.emoji}</span>
)}

                {item.name}
                <br />
                <small>{item.type} Model</small>
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">05. Garment Category</div>

          <select
            className="select"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPrompts(null);
            }}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </section>

        <section className="card">
          <div className="heading">06. Choose Your Creation</div>
          <div className="sub">
            What would you like to create?
          </div>

          <div className="grid">
            {(['Photography', 'Video'] as CreationMode[]).map((item) => (
              <button
                key={item}
                className={`option ${mode === item ? 'active' : ''}`}
                onClick={() => {
                  setMode(item);
                  setPrompts(null);
                }}
              >
                {item === 'Photography'
                  ? '📸 AI Photography'
                  : '🎬 AI Video'}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">07. Advertisement Format</div>
          <div className="sub">
            Choose where you want to use your advertisement.
          </div>

          <div className="grid">
            {outputFormats.map((item) => (
              <button
                key={item}
                className={`option ${format === item ? 'active' : ''}`}
                onClick={() => {
                  setFormat(item);
                  setPrompts(null);
                }}
              >
                {item === 'Post'
                  ? '🖼️ Social Media Post'
                  : '📱 WhatsApp / Instagram Status'}
              </button>
            ))}
          </div>

          <div className="sub" style={{ marginTop: 15, marginBottom: 0 }}>
            {format === 'Post'
              ? 'Selected layout: Portrait 4:5'
              : 'Selected layout: Vertical 9:16'}
          </div>
        </section>

        <section className="card">
          <div className="heading">08. Campaign Style</div>
          <div className="sub">
            Select the look for your advertisement.
          </div>

          <div className="grid">
            {styles.map((item) => (
              <button
                key={item}
                className={`option ${style === item ? 'active' : ''}`}
                onClick={() => {
                  setStyle(item);
                  setPrompts(null);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="heading">09. Generate Your Creation</div>
          <div className="sub">
            Review your selections and prepare your fashion campaign.
          </div>

          <button className="generate" onClick={handleGenerate}>
            ✨ Generate {mode}
          </button>

          {message && (
            <div className="message">{message}</div>
          )}

          {prompts && (
            <div className="message">
              <h3>AI Photography Prompt</h3>

              <p className="prompt-text">
                {prompts.photography}
              </p>

              <button
                className="option copy-button"
                onClick={() =>
                  copyPrompt(
                    prompts.photography,
                    'Photography prompt'
                  )
                }
              >
                Copy Photography Prompt
              </button>

              <h3 style={{ marginTop: 30 }}>
                Google Flow Video Prompt
              </h3>

              <p className="prompt-text">
                {prompts.video}
              </p>

              <button
                className="option copy-button"
                onClick={() =>
                  copyPrompt(
                    prompts.video,
                    'Video prompt'
                  )
                }
              >
                Copy Video Prompt
              </button>

              {copied && (
                <p style={{ marginTop: 15 }}>
                  {copied}
                </p>
              )}
            </div>
          )}
        </section>

      </main>

      <footer className="footer">
        RAMYAA COUTURE · be beautiful and classy
        <br />
        Boutique AI Studio ❤️
      </footer>
    </div>
  );
}

export default App;