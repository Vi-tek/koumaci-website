import './App.css';
import React, { useState } from "react";
import gifOne from "./assets/kiwico-1.gif";
import gifTwo from "./assets/kiwico-2.gif";
import gifThree from "./assets/kiwico-3.gif";

export const Logo = (props) => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 2134 2134"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    xmlSpace="preserve"
    style={{ fillRule: 'evenodd', clipRule: 'evenodd', strokeLinejoin: 'round', strokeMiterlimit: 2 }}
    {...props}
  >
    <g id="Page-1" transform="matrix(4.166667,0,0,4.166667,0,0)">
      <rect x="0" y="0" width="512" height="512" style={{ fill: 'none' }} />
      <g id="Layer-1">
        <g transform="matrix(1,0,0,1,187.0612,324.9385)">
          <path
            d="M0,-137.877C14.395,-152.964 41.667,-156.376 68.939,-156.734C96.211,-156.377 123.482,-152.964 137.877,-137.877C152.965,-123.482 156.377,-96.21 156.734,-68.939C156.377,-41.667 152.965,-14.395 137.878,0C123.483,15.087 96.211,18.499 68.939,18.857C41.667,18.499 14.395,15.088 0,0C-15.087,-14.395 -18.499,-41.667 -18.857,-68.938C-18.499,-96.21 -15.087,-123.482 0,-137.877"
            style={{ fill: 'rgb(242,104,33)', fillRule: 'nonzero' }}
          />
        </g>
        <g transform="matrix(1,0,0,1,257.6274,297.4273)">
          <path
            d="M0,-82.855L0,-81.439C0,-79.672 -0.401,-77.92 -1.164,-76.326C-3.033,-72.421 -4.5,-69.291 -5.566,-66.932C-6.844,-64.103 -7.482,-62.171 -7.482,-61.137L-7.482,-61.085C-7.47,-58.941 -4.551,-58.315 -3.661,-60.266L10.523,-91.372C13.042,-96.897 18.202,-100.764 24.217,-101.6C26.223,-101.878 28.386,-102.018 30.706,-102.018C37.975,-102.018 44.226,-100.01 49.458,-95.995C55.176,-91.492 58.035,-85.349 58.035,-77.563C58.035,-71.052 55.814,-64.65 51.374,-58.354C49.142,-55.19 46.565,-52.237 43.642,-49.496C39.136,-45.269 32.857,-43.756 26.745,-44.664C26.117,-44.757 25.506,-44.804 24.911,-44.804C24.884,-44.804 24.858,-44.804 24.831,-44.803C22.091,-44.776 21.644,-40.825 24.279,-40.071C25.778,-39.642 27.191,-39.136 28.516,-38.553C30.797,-37.549 33.489,-35.617 36.592,-32.758L47.688,-22.539C63.634,-7.852 53.513,18.92 31.835,19.16C31.657,19.162 31.478,19.163 31.299,19.163C24.668,19.163 18.98,17.46 14.235,14.053C8.638,10.099 4.258,4.077 1.096,-4.015L-7.391,-25.185L-7.848,-25.185C-9.854,-25.185 -10.858,-24.332 -10.858,-22.63C-10.858,-21.535 -10.008,-18.888 -8.304,-14.691C-6.858,-10.817 -4.797,-5.845 -2.122,0.222C-1.148,2.431 -0.639,4.823 -0.639,7.238C-0.639,9.501 -1.741,11.637 -3.616,12.904C-9.792,17.077 -18.077,19.163 -28.47,19.163C-35.04,19.163 -40.667,17.672 -45.352,14.692C-50.644,11.468 -53.29,6.875 -53.29,0.913L-53.29,-85.278C-53.29,-91.171 -49.771,-96.581 -44.28,-98.719C-38.945,-100.796 -32.428,-101.835 -24.729,-101.835C-18.099,-101.835 -12.471,-100.435 -7.848,-97.637C-2.616,-94.291 0,-89.364 0,-82.855"
            style={{ fill: 'white', fillRule: 'nonzero' }}
          />
        </g>
      </g>
    </g>
  </svg>
);


function App() {

  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedKit, setSelectedKit] = useState(null);

  const kits = [
    { title: 'Koumák Mini/Junior', desc: 'Postav jednoduchého rovera, nauč se obvody a základní programování.', time: '1,5 hod', price: '250Kč', details: 'Všechny materiály jsou bezpečné a připravené k sestavení.', img: require('./assets/kiwico-dinosaur.mp4') },
    { title: 'Koumák School', desc: 'Postav a otestuj papírové rakety', time: '30–45 min', price: '280Kč', details: 'Všechny materiály jsou bezpečné a připravené k sestavení.', img: require('./assets/kiwico-deliverybot.mp4') },
    { title: 'Koumák Pro', desc: 'Výzvy mostů a nosníků', time: '1–2 hod', price: '550Kč', details: 'Rozvíjí logiku a inženýrské myšlení.', img: require('./assets/kiwico-megahand.mp4') },
  ];

  const steps = [
    { step: 'Vyber', text: 'Vyber sadu nebo předplatné podle věku a zájmů.', img: gifOne },
    { step: 'Stav', text: 'Postupujte podle ilustrovaných návodů – rodiče a děti společně.', img: gifTwo },
    { step: 'Hraj', text: 'Experimentujte, opakujte a odemykejte online výzvy.', img: gifThree },
  ];

  const reviews = [
    { name: "Eva Nováková", quote: "Děti byly nadšené!", pfp: "https://i.pravatar.cc/150?u=1" },
    { name: "Petr Svoboda", quote: "Skvělé projekty každý měsíc.", pfp: "https://i.pravatar.cc/150?u=2" },
    { name: "Jana Dvořáková", quote: "Perfektní rodinná aktivita.", pfp: "https://i.pravatar.cc/150?u=3" },
  ];

  const faqs = [
    { question: 'Pro jaký věk jsou sady vhodné?', answer: 'Většina sad je označena doporučeným věkem (5–8, 7–10, 9–12). Aktivity lze přizpůsobit mladším nebo starším dětem.' },
    { question: 'Jsou materiály bezpečné a znovupoužitelné?', answer: 'Ano — používáme netoxické materiály vhodné pro děti. Mnoho projektů obsahuje díly, které lze znovu použít nebo recyklovat.' },
  ];

  const openPopup = (kit) => {
    setSelectedKit(kit);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
    setSelectedKit(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-fuego-orange-50 via-purple-50 to-flash-orange-50 text-slate-800">
      <link
        href="https://fonts.googleapis.com/css2?family=Manjari:wght@400;700&family=Modak&display=swap&family=Nunito:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <style>{` 
        .font-heading { font-family: 'Nunito', sans-serif; }
        .font-manjari { font-family: 'Manjari', sans-serif; }
        .font-modak { font-family: 'Modak', cursive; }
      `}</style>

      {/* HEADER */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 flex items-center justify-center ">
            <div className="p-6">
              <Logo width="17vw" height="17vh"></Logo>
            </div>
          </div>
          <div>
            <div className="text-2xl font-heading font-extrabold">Koumáci</div>
            <div className="text-xs text-slate-600 font-manjari">kreativní sady pro zvídavé děti</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-4 text-sm">
          <a className="px-3 py-2 rounded-md hover:bg-white/60">Sady</a>
          <a className="px-3 py-2 rounded-md hover:bg-white/60">Předplatné</a>
          <a className="px-3 py-2 rounded-md hover:bg-white/60">Jak to funguje</a>
          <a className="px-3 py-2 rounded-md hover:bg-white/60">Pro rodiče</a>
          <button className="bg-bitter-green text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition">Obchod</button>
        </nav>

        <div className="md:hidden">
          <button aria-label="Otevřít menu" className="p-2 rounded-lg bg-white/70">☰</button>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-modak leading-tight text-fuego-orange-500">Hraj. Stav. Objevuj.</h1>
          <p className="mt-4 text-lg font-manjari text-slate-700">
            Koumáci přináší praktické aktivity ze světa vědy, techniky, inženýrství a matematiky přímo domů —
            vhodné pro děti 5–12 let a navrženo pro společné učení rodič-dítě.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="bg-flash-orange-500 px-5 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition">Získej první sadu</button>
            <button className="border border-amber-300 px-5 py-3 rounded-2xl font-semibold bg-white/80">Prozkoumat sady</button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span className="inline-block w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow">⭐</span>
              <span className="font-manjari">Hodnocení rodičů 4,9 / 5</span>
            </div>
            <div className="h-2 w-px bg-slate-200" />
            <div className="font-manjari">Doprava zdarma nad 670Kč</div>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-3xl p-6 bg-white/80 shadow-2xl transform rotate-1">
            <div className="flex items-center gap-4">
              <div className="w-28 h-28 bg-gradient-to-tr from-cyan-300 to-blue-400 rounded-xl flex items-center justify-center shadow-inner">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="7" width="16" height="11" rx="2" fill="#fff" />
                  <circle cx="9" cy="12" r="1.4" fill="#111827" />
                  <circle cx="15" cy="12" r="1.4" fill="#111827" />
                  <rect x="10.5" y="15" width="3" height="1.5" rx="0.3" fill="#111827" />
                </svg>
              </div>
              <div>
                <div className="font-heading font-extrabold text-xl">{kits[0].title}</div>
                <div className="text-sm text-slate-600 font-manjari">{kits[0].desc}</div>
                <div className="mt-3 font-semibold">Věk 7–10 • 1,5 hod</div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-3 bg-indigo-50 rounded-lg font-manjari">Praktické experimenty</div>
              <div className="p-3 bg-pink-50 rounded-lg font-manjari">Návody pro rodiče a děti</div>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg">Koupit sadu {kits[0].price}</button>
              <button className="flex-1 border border-purple-300 rounded-lg">Podívat se dovnitř</button>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-6 w-32 h-32 rounded-full bg-yellow-200/90 flex items-center justify-center font-heading font-extrabold shadow-lg">Zábava</div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-heading font-extrabold">
          Měsíční sady a samostatné projekty
        </h2>
        <p className="mt-2 text-slate-600 font-manjari">
          Vyberte si jednorázovou aktivitu nebo předplatné pro nové sady každý měsíc.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kits.map((kit) => (
            <article
              key={kit.title}
              className="rounded-2xl bg-white/80 p-5 shadow hover:scale-105 transition flex flex-col justify-between"
            >
              {/* Video + Content */}
              <div>
                <div className="w-full rounded-xl bg-gradient-to-r from-rose-100 to-amber-100 flex items-center justify-center overflow-hidden">
                  <video
                    controls
                    autoPlay
                    loop
                    muted
                    style={{ borderRadius: "15px", width: "100%", height: "auto" }}
                  >
                    <source src={kit.img} type="video/mp4" />
                  </video>
                </div>
                <h3 className="mt-4 font-heading font-extrabold text-lg">{kit.title}</h3>
                <p className="mt-2 text-sm font-manjari text-slate-600">{kit.desc}</p>
                <div className="mt-2 text-sm font-semibold">
                  {kit.time} • {kit.price}
                </div>
              </div>

              {/* Button at the bottom */}
              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => openPopup(kit)}
                  className="text-mm px-3 py-1 bg-flash-orange-500 rounded-lg">
                  Koupit
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-heading font-extrabold">Jak to funguje</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="rounded-xl p-6 bg-white/90 shadow">
              <div className="w-16 h-16 rounded-lg bg-indigo-100 flex items-center justify-center font-heading font-extrabold text-xl"><img src={s.img} height={64} width={64} /></div>
              <h4 className="mt-4 font-heading font-extrabold text-lg">{s.step}</h4>
              <p className="mt-2 text-sm font-manjari text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUBSCRIPTION CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12 bg-gradient-to-r from-white/60 to-white/40 rounded-t-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-heading font-extrabold">Měsíční objevovací box</h3>
            <p className="mt-3 text-slate-700 font-manjari">Nová témata, nové výzvy — každý box obsahuje návody a tipy pro hlubší učení.</p>
          </div>
        </div>
      </section>
      {/* REVIEWS */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-heading font-extrabold">Oblíbené rodinami</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <blockquote
              key={r.name}
              className="rounded-xl p-6 bg-white/90 shadow flex flex-col items-start"
            >
              {/* Reviewer info */}
              <div className="flex items-center mb-4">
                <img
                  src={r.pfp || "https://thispersondoesnotexist.com/image"} // fallback URL
                  alt={r.name}
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
                <span className="font-semibold">{r.name}</span>
              </div>

              {/* Quote */}
              <p className="font-manjari text-slate-700">“{r.quote}”</p>
            </blockquote>
          ))}
        </div>
      </section>


      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-heading font-extrabold text-center">Nejčastější dotazy</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((f) => (
            <details key={f.question} className="p-4 rounded-lg bg-white/90 shadow">
              <summary className="font-heading font-extrabold">{f.question}</summary>
              <p className="mt-2 font-manjari text-sm text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm font-manjari">© {new Date().getFullYear()} Koumáci — pro zvídavé děti.</div>
          <div className="flex items-center gap-4 text-sm">
            <a className="hover:underline">Soukromí</a>
            <a className="hover:underline">Podmínky</a>
            <a className="bg-flash-orange-500 px-3 py-2 rounded-md">Kontakt</a>
          </div>
        </div>
      </footer>

      {/* POPUP */}
      {popupOpen && selectedKit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-lg relative">
            <video controls autoPlay loop muted style={{ borderRadius: "15px" }} h ><source src={selectedKit.img} type='video/mp4'></source></video>
            <div className='p-4'></div>
            <h3 className="text-xl font-heading font-extrabold mb-2">{selectedKit.title}</h3>
            <p className="font-manjari text-slate-700 mb-4">{selectedKit.desc}</p>
            <p className="font-manjari text-slate-800 font-bold">Detaily: </p>
            <p className="font-manjari text-slate-700 mb-2">{selectedKit.details}</p>
            <p className="font-heading font-bold text-lg mb-4">Cena: {selectedKit.price}</p>
            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-bitter-green text-white px-4 py-2 rounded-lg font-semibold">Potvrdit</button>
              <button onClick={closePopup} className="flex-1 border border-gray-300 px-4 py-2 rounded-lg">Zrušit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


export default App;
