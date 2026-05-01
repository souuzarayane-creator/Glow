/* ===============================
   💪 GLOW UP TRACKER — PWA VERSION
   (Ready to deploy on Vercel)
   =============================== */

/* ===============================
   1. APP (App.jsx)
   =============================== */

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function App() {
  const [water, setWater] = useState(0);
  const [creatineTaken, setCreatineTaken] = useState(false);
  const [calInput, setCalInput] = useState("");
  const [calories, setCalories] = useState([]);
  const [notes, setNotes] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    setWater(Number(localStorage.getItem("water") || 0));
    setCreatineTaken(JSON.parse(localStorage.getItem("creatine") || "false"));
    setCalories(JSON.parse(localStorage.getItem("calories") || "[]"));
    setSavedNotes(JSON.parse(localStorage.getItem("notes") || "[]"));
    setPhotos(JSON.parse(localStorage.getItem("photos") || "[]"));
  }, []);

  useEffect(() => {
    localStorage.setItem("water", water);
    localStorage.setItem("creatine", creatineTaken);
    localStorage.setItem("calories", JSON.stringify(calories));
    localStorage.setItem("notes", JSON.stringify(savedNotes));
    localStorage.setItem("photos", JSON.stringify(photos));
  }, [water, creatineTaken, calories, savedNotes, photos]);

  const addWater = () => setWater(water + 250);

  const addCalories = () => {
    if (!calInput) return;
    setCalories([...calories, Number(calInput)]);
    setCalInput("");
  };

  const totalCalories = calories.reduce((a, b) => a + b, 0);

  const addNote = () => {
    if (!notes) return;
    setSavedNotes([...savedNotes, notes]);
    setNotes("");
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setPhotos([...photos, reader.result]);
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-4 space-y-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold">💪 Glow Up Tracker</h1>

      <Card><CardContent className="p-4">
        <h2>💧 Água</h2>
        <p>{water} ml</p>
        <Button onClick={addWater}>+250ml</Button>
      </CardContent></Card>

      <Card><CardContent className="p-4">
        <h2>💊 Creatina</h2>
        <p>{creatineTaken ? "OK" : "Não tomada"}</p>
        <Button onClick={() => setCreatineTaken(!creatineTaken)}>Marcar</Button>
      </CardContent></Card>

      <Card><CardContent className="p-4">
        <h2>🍽️ Calorias</h2>
        <Input value={calInput} onChange={(e)=>setCalInput(e.target.value)} />
        <Button onClick={addCalories}>Adicionar</Button>
        <p>Total: {totalCalories}</p>
      </CardContent></Card>

      <Card><CardContent className="p-4">
        <h2>📝 Notas</h2>
        <Input value={notes} onChange={(e)=>setNotes(e.target.value)} />
        <Button onClick={addNote}>Salvar</Button>
      </CardContent></Card>

      <Card><CardContent className="p-4">
        <h2>📸 Evolução</h2>
        <Input type="file" onChange={handlePhoto} />
        <div className="grid grid-cols-2 gap-2">
          {photos.map((p,i)=>(<img key={i} src={p} className="rounded"/>))}
        </div>
      </CardContent></Card>
    </div>
  );
}

/* ===============================
   2. PWA SETUP (IMPORTANT)
   =============================== */

/* 📄 public/manifest.json */
{
  "name": "Glow Up Tracker",
  "short_name": "GlowUp",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

/* ===============================
   3. INDEX.HTML (add this line)
   =============================== */

/*
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#000000" />
*/

/* ===============================
   4. PUSH NOTIFICATIONS (OPTIONAL)
   =============================== */

/* iOS limitation: notifications only work when installed as PWA + permissions */

// Example (future upgrade):
// Notification.requestPermission();
// new Notification("Drink water 💧");

/* ===============================
   5. DEPLOY
   =============================== */

/*
1. Upload to GitHub
2. Connect Vercel
3. Deploy
4. Open link in Safari
5. Add to Home Screen 📱
*/
