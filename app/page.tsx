'use client';
import { useState } from 'react';
import QRCode from 'react-qr-code';

export default function Home() {

  const [inputValue, setInputValue] = useState('');

const downloadQRCODE = () => {
  const svg = document.getElementById("qrcode-img") as SVGSVGElement | null;
  const typeSelect = document.getElementById("type-img") as HTMLSelectElement | null;

  if (!svg || !typeSelect) return;

  const format = typeSelect.value;

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svg);

  if (format === "svg") {
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.svg";
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  if (format === "png") {
    const scale = 4;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      const baseSize = 256;
      canvas.width = baseSize * scale;
      canvas.height = baseSize * scale;

      if (ctx) {
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL("image/png");

        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
      }

      URL.revokeObjectURL(url);
    };

    img.src = url;
  }
};


  return (
    <div className='flex flex-col'>
      <h1 className='text-slate-800 text-xl font-bold mx-auto'>Ez qr code</h1>
      <label className='text-slate-700 mx-2 text-sm mb-2'>Digite aqui um URL ou texto:</label>
      <input 
        type="text" 
        name="qrcode" 
        id="qrcode-input" 
        className='bg-transparent mx-2 placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <div className='mx-auto my-5'>
        <QRCode
          id='qrcode-img'
          className='mx-auto'
          size={256}
          style={{ height: "auto", maxWidth: "90%", width: "100%" }}
          value={inputValue}
          viewBox={`0 0 256 256`}
        />
        <select id='type-img' className='m-2 border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-400 hover:border-slate-300 transition duration-300 ease shadow-sm focus:shadow'>
          <option value="png">PNG</option>
          <option value="svg">SVG</option>
        </select>
        <button className='w-full rounded-md m-2 bg-slate-800 py-2 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none' onClick={downloadQRCODE}>Baixar</button>
      </div>
    </div>
  );
}
