import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Sparkles,
  ShoppingBag,
  Heart,
  X,
  Loader2,
  Home,
  CheckSquare,
  Square,
  Plus,
  Send,
  Camera,
  Eye,
  Trash2,
  SlidersHorizontal,
  AlertCircle,
  Check,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

/**
 * Custom inline SVG Logo matching the exact user brand design:
 * Bold black sans-serif 'TryOn' with a minimalist black wire coat hanger
 * hooking directly into the bottom-right curve of the 'O' with a crisp white cutout overlap.
 */
const TryOnLogo = ({ className = "h-10" }) => (
  <svg
    viewBox="0 0 360 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="TryOn Logo"
  >
    {/* T */}
    <path
      d="M14 22H92V39H63V114H43V39H14V22Z"
      fill="#000000"
    />
    {/* r */}
    <path
      d="M99 48H117V58C121 51 128 46 137 46C140 46 143 46.5 145 47.5V65C142 64 138.5 63.5 135 63.5C124 63.5 118 70.5 118 82.5V114H99V48Z"
      fill="#000000"
    />
    {/* y */}
    <path
      d="M148 48H168L184 92L200 48H220L191 122C185 137 177 143 163 143C158 143 153 142 149 140.5V125C152 126 155.5 126.5 159 126.5C166 126.5 170 123.5 173 116L175 111L148 48Z"
      fill="#000000"
    />
    {/* O */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M266 20C294.5 20 315 40.5 315 68C315 95.5 294.5 116 266 116C237.5 116 217 95.5 217 68C217 40.5 237.5 20 266 20ZM266 37.5C248 37.5 236.5 50.5 236.5 68C236.5 85.5 248 98.5 266 98.5C284 98.5 295.5 85.5 295.5 68C295.5 50.5 284 37.5 266 37.5Z"
      fill="#000000"
    />
    {/* n */}
    <path
      d="M324 48H342V57.5C346.5 50.5 353.5 46.5 360 46.5V64.5C349 64.5 343 70.5 343 82V114H324V48Z"
      fill="#000000"
      transform="translate(-4, 0) scale(0.96, 1)"
    />
    {/* White cutout halo where hanger hook passes across the bottom-right curve of 'O' */}
    <path
      d="M266 97C266 86 274 79 283 79C292 79 298 86 297 95C296 102 291 108 286 113"
      stroke="#FFFFFF"
      strokeWidth="9"
      strokeLinecap="round"
    />
    {/* Minimalist Wire Coat Hanger hooked inside 'O' */}
    <path
      d="M266 97C266 86.5 274 79.5 283 79.5C291.5 79.5 297.5 86 296.5 94.5C295.5 102.5 289.5 108.5 283 115L214 155C206 159.5 209 167 219 166L341 144C351 142 352 133 342 130L283 115"
      stroke="#000000"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Generates high-resolution studio product data URLs via HTML5 Canvas
 * matching the exact 4 Zara items provided by the user (colors, textures, studio lighting).
 * Users can also click the camera icon on any card to swap in their exact local JPG file.
 */
function createStudioProductDataUrl(type) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');

  // Off-white Zara studio backdrop (#EFEFEF -> #E6E5E1)
  const bgGrad = ctx.createLinearGradient(0, 0, 600, 800);
  bgGrad.addColorStop(0, '#F2F1EE');
  bgGrad.addColorStop(1, '#E5E4E0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 600, 800);

  // Subtle studio drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.16)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetX = -12;
  ctx.shadowOffsetY = 22;

  if (type === 'overcoat') {
    // 07610752700-p: Tall model wearing long dark brown relaxed wool-blend overcoat over striped shirt, tie & pinstriped trousers
    // Studio floor
    ctx.fillStyle = '#383838';
    ctx.fillRect(0, 725, 600, 75);

    // Model head & neck
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#3B2820';
    ctx.beginPath();
    ctx.ellipse(300, 112, 24, 31, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hair
    ctx.fillStyle = '#181412';
    ctx.beginPath();
    ctx.ellipse(300, 94, 24, 16, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // Neck & scarf
    ctx.fillStyle = '#3B2820';
    ctx.fillRect(291, 138, 18, 22);
    ctx.fillStyle = '#6A5D55';
    ctx.fillRect(287, 145, 26, 14);

    // Striped shirt & tie underneath
    ctx.fillStyle = '#8C7A6B';
    ctx.fillRect(272, 165, 56, 175);
    ctx.fillStyle = '#4B443E';
    ctx.fillRect(296, 165, 10, 170);

    // Pinstriped trousers
    ctx.fillStyle = '#423E3B';
    ctx.beginPath();
    ctx.moveTo(256, 335);
    ctx.lineTo(344, 335);
    ctx.lineTo(352, 728);
    ctx.lineTo(306, 728);
    ctx.lineTo(300, 480);
    ctx.lineTo(294, 728);
    ctx.lineTo(248, 728);
    ctx.closePath();
    ctx.fill();

    // Pinstripe lines
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1;
    for (let x = 254; x < 346; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 340);
      ctx.lineTo(x, 725);
      ctx.stroke();
    }

    // Leather shoes
    ctx.fillStyle = '#2A1B14';
    ctx.beginPath();
    ctx.ellipse(268, 736, 24, 10, -0.1, 0, Math.PI * 2);
    ctx.ellipse(332, 736, 24, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Long Dark Brown Relaxed Wool Overcoat
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 28;
    const coatGrad = ctx.createLinearGradient(190, 160, 410, 620);
    coatGrad.addColorStop(0, '#5A4738');
    coatGrad.addColorStop(0.5, '#4C3B2E');
    coatGrad.addColorStop(1, '#3D2F24');
    ctx.fillStyle = coatGrad;

    // Left Coat Panel
    ctx.beginPath();
    ctx.moveTo(276, 158);
    ctx.lineTo(222, 178);
    ctx.lineTo(192, 345);
    ctx.lineTo(222, 355);
    ctx.lineTo(234, 260);
    ctx.lineTo(212, 608);
    ctx.lineTo(278, 616);
    ctx.lineTo(286, 165);
    ctx.closePath();
    ctx.fill();

    // Right Coat Panel
    ctx.beginPath();
    ctx.moveTo(324, 158);
    ctx.lineTo(378, 178);
    ctx.lineTo(408, 345);
    ctx.lineTo(378, 355);
    ctx.lineTo(366, 260);
    ctx.lineTo(388, 608);
    ctx.lineTo(322, 616);
    ctx.lineTo(314, 165);
    ctx.closePath();
    ctx.fill();

    // Lapels
    ctx.fillStyle = '#433327';
    ctx.beginPath();
    ctx.moveTo(276, 158);
    ctx.lineTo(256, 184);
    ctx.lineTo(283, 212);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(324, 158);
    ctx.lineTo(344, 184);
    ctx.lineTo(317, 212);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'sweater') {
    // 03597333800-e1: Flat-lay black crew-neck textured knit sweater
    const knitGrad = ctx.createLinearGradient(140, 200, 460, 620);
    knitGrad.addColorStop(0, '#222222');
    knitGrad.addColorStop(0.5, '#171717');
    knitGrad.addColorStop(1, '#111111');
    ctx.fillStyle = knitGrad;

    // Sweater Silhouette
    ctx.beginPath();
    ctx.moveTo(245, 205);
    ctx.quadraticCurveTo(300, 225, 355, 205);
    ctx.lineTo(432, 232);
    ctx.lineTo(485, 628);
    ctx.lineTo(432, 636);
    ctx.lineTo(395, 340);
    ctx.lineTo(395, 595);
    ctx.lineTo(205, 595);
    ctx.lineTo(205, 340);
    ctx.lineTo(168, 636);
    ctx.lineTo(115, 628);
    ctx.lineTo(168, 232);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = 'transparent';
    // Crew neck ribbing
    ctx.strokeStyle = '#2B2B2B';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(245, 207);
    ctx.quadraticCurveTo(300, 235, 355, 207);
    ctx.stroke();

    // Zara Neck Label
    ctx.fillStyle = '#333333';
    ctx.fillRect(282, 224, 36, 12);

    // Textured vertical knit ribs
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let x = 212; x <= 388; x += 8) {
      ctx.beginPath();
      ctx.setLineDash([6, 4]);
      ctx.moveTo(x, 235);
      ctx.lineTo(x, 588);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  } else if (type === 'sunglasses') {
    // 02727312500-e3: Rectangular dark tortoiseshell/brown acetate sunglasses with purple lenses
    ctx.shadowOffsetX = -6;
    ctx.shadowOffsetY = 18;
    ctx.shadowBlur = 22;

    // Temple arms
    ctx.strokeStyle = '#3C2E1E';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(145, 488);
    ctx.lineTo(305, 456);
    ctx.quadraticCurveTo(322, 454, 330, 470);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(285, 512);
    ctx.lineTo(445, 476);
    ctx.quadraticCurveTo(462, 473, 466, 488);
    ctx.stroke();

    // Front Frame (Brown/Tortoiseshell Acetate)
    ctx.fillStyle = '#463522';
    ctx.beginPath();
    ctx.moveTo(135, 482);
    ctx.lineTo(292, 505);
    ctx.lineTo(284, 548);
    ctx.lineTo(212, 536);
    ctx.lineTo(203, 522);
    ctx.lineTo(192, 532);
    ctx.lineTo(136, 518);
    ctx.closePath();
    ctx.fill();

    // Purple-tinted lenses
    ctx.shadowColor = 'transparent';
    const lensGrad = ctx.createLinearGradient(140, 485, 285, 540);
    lensGrad.addColorStop(0, '#5A4352');
    lensGrad.addColorStop(1, '#795B6E');
    ctx.fillStyle = lensGrad;

    // Left lens
    ctx.beginPath();
    ctx.roundRect(142, 490, 52, 28, 5);
    ctx.fill();

    // Right lens
    ctx.beginPath();
    ctx.roundRect(214, 502, 66, 34, 6);
    ctx.fill();

    // Metallic temple pin detail
    ctx.fillStyle = '#D4D0C8';
    ctx.fillRect(318, 501, 16, 3);
  } else if (type === 'jacket') {
    // 04720802700-e1: Flat-lay dark brown distressed cropped leather jacket with shirt collar & twin flap pockets
    const leatherGrad = ctx.createLinearGradient(160, 200, 440, 580);
    leatherGrad.addColorStop(0, '#4E3928');
    leatherGrad.addColorStop(0.45, '#3B291B');
    leatherGrad.addColorStop(1, '#2D1E13');
    ctx.fillStyle = leatherGrad;

    // Jacket body + sleeves
    ctx.beginPath();
    ctx.moveTo(250, 205);
    ctx.lineTo(350, 205);
    ctx.lineTo(428, 236);
    ctx.lineTo(465, 585);
    ctx.lineTo(418, 592);
    ctx.lineTo(396, 360);
    ctx.lineTo(396, 528);
    ctx.lineTo(204, 528);
    ctx.lineTo(204, 360);
    ctx.lineTo(182, 592);
    ctx.lineTo(135, 585);
    ctx.lineTo(172, 236);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = 'transparent';
    // Leather highlights
    ctx.strokeStyle = 'rgba(215, 180, 145, 0.22)';
    ctx.lineWidth = 2;

    // Shirt collar
    ctx.fillStyle = '#4A3626';
    ctx.beginPath();
    ctx.moveTo(252, 202);
    ctx.lineTo(300, 224);
    ctx.lineTo(268, 268);
    ctx.lineTo(240, 234);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(348, 202);
    ctx.lineTo(300, 224);
    ctx.lineTo(332, 268);
    ctx.lineTo(360, 234);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center placket & brass snaps
    ctx.fillStyle = '#332216';
    ctx.fillRect(291, 224, 18, 304);
    ctx.strokeRect(291, 224, 18, 304);

    ctx.fillStyle = '#9D8358';
    [258, 314, 370, 426, 482, 514].forEach((y) => {
      ctx.beginPath();
      ctx.arc(300, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Two Large Front Flap Pockets
    ctx.fillStyle = '#3D2B1D';
    // Left pocket
    ctx.fillRect(212, 376, 72, 96);
    ctx.strokeRect(212, 376, 72, 96);
    ctx.fillStyle = '#473323';
    ctx.fillRect(210, 374, 76, 24);
    ctx.strokeRect(210, 374, 76, 24);

    // Right pocket
    ctx.fillStyle = '#3D2B1D';
    ctx.fillRect(316, 376, 72, 96);
    ctx.strokeRect(316, 376, 72, 96);
    ctx.fillStyle = '#473323';
    ctx.fillRect(314, 374, 76, 24);
    ctx.strokeRect(314, 374, 76, 24);

    // Waistband hem
    ctx.strokeRect(204, 502, 192, 26);
  }

  ctx.restore();
  return canvas.toDataURL('image/jpeg', 0.92);
}

const INITIAL_CATALOG = [
  {
    id: 'zara-07610752700',
    ref: '07610752700',
    name: 'Manteau coupe ample en mélange de laine',
    category: 'Manteaux',
    price: 199.00,
    priceFormatted: '199,00 €',
    visualType: 'overcoat',
    description:
      'Manteau long coupe ample en mélange de laine marron foncé. Col à revers, manches raglan longues, poches passepoilées sur les côtés et patte de boutonnage dissimulée.'
  },
  {
    id: 'zara-03597333800',
    ref: '03597333800',
    name: 'Pull coupe regular texturé',
    category: 'Pulls',
    price: 39.95,
    priceFormatted: '39,95 €',
    visualType: 'sweater',
    description:
      'Pull en maille noire texturée en relief, coupe regular, col rond côtelé et manches longues avec finitions bord-côtes.'
  },
  {
    id: 'zara-02727312500',
    ref: '02727312500',
    name: 'Lunettes de soleil rectangulaires',
    category: 'Accessoires',
    price: 49.95,
    priceFormatted: '49,95 €',
    visualType: 'sunglasses',
    description:
      'Lunettes de soleil à monture rectangulaire en acétate marron écaille foncé avec verres teintés prune/violet et détails métalliques sur les branches.'
  },
  {
    id: 'zara-04720802700',
    ref: '04720802700',
    name: 'Veste courte en cuir',
    category: 'Vestes',
    price: 149.00,
    priceFormatted: '149,00 €',
    visualType: 'jacket',
    description:
      'Blouson court coupe cropped en cuir marron foncé patiné, col chemise, patte à boutons-pression métalliques et deux grandes poches plaquées à rabat sur le devant.'
  }
];

export default function App() {
  const [view, setView] = useState('catalog'); // 'catalog' | 'tryon' | 'favorites' | 'cart'
  const [catalog, setCatalog] = useState(() =>
    INITIAL_CATALOG.map((item) => ({
      ...item,
      image: createStudioProductDataUrl(item.visualType)
    }))
  );

  const [selectedItemId, setSelectedItemId] = useState(null);
  const selectedItem = catalog.find((i) => i.id === selectedItemId) || null;

  // User Photo & Generated Render State
  const [userUploadedPhoto, setUserUploadedPhoto] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Mix & Match Personal Wardrobe State
  const [personalItems, setPersonalItems] = useState([]);
  const personalFileInputRef = useRef(null);

  // Specialized AI Image Refinement Chat State
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  // Shopping State (Favorites & Cart)
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]); // { cartId, productId, size, quantity }
  const [selectedSize, setSelectedSize] = useState('M');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  const fileInputRef = useRef(null);
  const productImageOverrideRefs = useRef({});

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isProcessing]);

  // Allow user to load their exact local JPG file onto any catalog product card if desired
  const handleProductImageOverride = (e, productId) => {
    e.stopPropagation();
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setCatalog((prev) =>
        prev.map((item) =>
          item.id === productId ? { ...item, image: reader.result } : item
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product) => {
    if (!product) return;
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.productId === product.id && entry.size === selectedSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [
        ...prev,
        {
          cartId: `${product.id}-${selectedSize}-${Date.now()}`,
          productId: product.id,
          size: selectedSize,
          quantity: 1
        }
      ];
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const updateCartQuantity = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cart.reduce((acc, item) => {
    const prod = catalog.find((p) => p.id === item.productId);
    return acc + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const openTryOnForProduct = (item) => {
    setSelectedItemId(item.id);
    setView('tryon');
    setGeneratedImage(null);
    setErrorMsg('');
    setChatHistory([
      {
        role: 'assistant',
        text: `Cabine prête pour : ${item.name}. Importez votre photo ci-dessus, ajoutez vos propres pièces si vous le souhaitez, puis lancez l'essayage IA.`
      }
    ]);
  };

  const handleUserPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setUserUploadedPhoto(reader.result);
      setGeneratedImage(null);
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handlePersonalItemUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').slice(0, 22);
      setPersonalItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: cleanName || `Pièce perso ${prev.length + 1}`,
          base64: reader.result,
          selected: true
        }
      ]);
    };
    reader.readAsDataURL(file);
  };

  const togglePersonalItem = (id) => {
    setPersonalItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const removePersonalItem = (id) => {
    setPersonalItems((prev) => prev.filter((item) => item.id !== id));
  };

  /**
   * Calls Gemini Image API with exponential backoff for:
   * 1) Initial Virtual Try-On generation (user photo + Zara garment + checked personal items + optional custom instructions)
   * 2) Iterative image refinement via the AI Editor Chat (refining the previously generated try-on image)
   */
  const runGeminiTryOn = async ({ customInstruction = '', isRefinement = false } = {}) => {
    if (!userUploadedPhoto || !selectedItem) return;

    setIsProcessing(true);
    setErrorMsg('');

    try {
      const sourceDataUrl =
        isRefinement && generatedImage ? generatedImage : userUploadedPhoto;
      const [userHeader, userBase64] = sourceDataUrl.split(',');
      const userMime = userHeader.split(':')[1].split(';')[0];

      const [garmentHeader, garmentBase64] = selectedItem.image.split(',');
      const garmentMime = garmentHeader.split(':')[1].split(';')[0];

      const activePersonalItems = personalItems.filter((p) => p.selected);

      let promptText = '';
      if (isRefinement && generatedImage) {
        promptText =
          `You are a high-fashion Zara virtual fitting room AI photo editor. ` +
          `Modify the FIRST image (current virtual try-on render) according to this exact client instruction: "${customInstruction}". ` +
          `Keep the person's identity, face, hair, body proportions, pose, and studio/room background consistent. ` +
          `Maintain photorealistic fabric texture, natural folds, shadows, and lighting matching the Zara garment "${selectedItem.name}" (${selectedItem.description}).`;
      } else {
        promptText =
          `Photorealistic fashion virtual try-on. Dress the person in the FIRST image with the Zara item shown in the SECOND reference image: "${selectedItem.name}" (${selectedItem.description}, taille ${selectedSize}). `;
        if (activePersonalItems.length > 0) {
          promptText += `Simultaneously dress the person with the supplementary personal garments shown in the subsequent reference images (${activePersonalItems
            .map((p) => p.name)
            .join(', ')}), combining them into one cohesive, realistic outfit. `;
        }
        if (customInstruction.trim()) {
          promptText += `Specific styling instruction from the client: "${customInstruction.trim()}". `;
        }
        promptText +=
          `Preserve the person's exact face, skin tone, hair, body proportions, posture, and original background. ` +
          `Ensure ultra-realistic garment draping, accurate proportions, natural fabric folds, and seamless lighting.`;
      }

      const parts = [
        { text: promptText },
        { inlineData: { mimeType: userMime, data: userBase64 } },
        { text: `Zara garment reference (${selectedItem.name}):` },
        { inlineData: { mimeType: garmentMime, data: garmentBase64 } }
      ];

      if (!isRefinement) {
        activePersonalItems.forEach((pItem, idx) => {
          const [pHeader, pBase64] = pItem.base64.split(',');
          const pMime = pHeader.split(':')[1].split(';')[0];
          parts.push({
            text: `Supplementary personal garment ${idx + 1} (${pItem.name}):`
          });
          parts.push({ inlineData: { mimeType: pMime, data: pBase64 } });
        });
      }

      const payload = {
        contents: [
          {
            role: 'user',
            parts
          }
        ],
        generationConfig: {
          responseModalities: ['IMAGE']
        }
      };

      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent?key=${apiKey}`;

      let result = null;
      const delays = [1000, 2000, 4000];
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          result = await response.json();
          break;
        }
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
        } else {
          throw new Error(`HTTP ${response.status}`);
        }
      }

      const imagePart = result?.candidates?.[0]?.content?.parts?.find(
        (p) => p.inlineData
      );

      if (imagePart?.inlineData) {
        const newImageUrl = `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
        setGeneratedImage(newImageUrl);
        setShowOriginal(false);
        setChatHistory((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: isRefinement
              ? `Retouche appliquée : « ${customInstruction} ». Vous pouvez continuer à affiner le rendu ou maintenir le bouton sur l'image pour comparer.`
              : `Essayage généré avec ${selectedItem.name}${
                  activePersonalItems.length > 0
                    ? ` + ${activePersonalItems.length} pièce(s) personnelle(s)`
                    : ''
                }. Demandez-moi ci-dessous toute modification souhaitée (coupe, ouverture, lumière...).`
          }
        ]);
      } else {
        setErrorMsg(
          "L'IA n'a pas pu finaliser le rendu sur cette photo. Essayez une photo de face bien éclairée."
        );
      }
    } catch (err) {
      setErrorMsg(
        'Impossible de contacter le moteur IA pour le moment. Veuillez réessayer.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendChatInstruction = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || isProcessing) return;

    if (!userUploadedPhoto) {
      setChatHistory((prev) => [
        ...prev,
        { role: 'user', text: trimmed },
        {
          role: 'assistant',
          text: 'Veuillez d’abord importer votre photo principale pour que je puisse appliquer cette instruction.'
        }
      ]);
      setChatInput('');
      return;
    }

    setChatHistory((prev) => [...prev, { role: 'user', text: trimmed }]);
    setChatInput('');

    runGeminiTryOn({
      customInstruction: trimmed,
      isRefinement: Boolean(generatedImage)
    });
  };

  const quickPrompts = [
    'Ouvre le manteau / la veste',
    'Ajuste la coupe plus près du corps',
    'Lumière studio plus naturelle',
    'Rentre le haut dans le pantalon'
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-black font-sans selection:bg-black selection:text-white flex justify-center">
      {/* Mobile-first B2B App Shell */}
      <div className="w-full max-w-md bg-white min-h-screen flex flex-col relative shadow-[0_0_50px_rgba(0,0,0,0.08)] border-x border-neutral-200">
        {/* Top Navigation Header */}
        <header className="bg-white/95 backdrop-blur-md border-b border-black px-5 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="w-16 flex items-center">
            {view !== 'catalog' ? (
              <button
                onClick={() => setView('catalog')}
                className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:opacity-60 transition py-1"
                aria-label="Retour au catalogue"
              >
                <Home size={18} strokeWidth={1.75} />
              </button>
            ) : (
              <span className="text-[10px] font-black tracking-[0.22em] uppercase text-neutral-400">
                ZARA
              </span>
            )}
          </div>

          {/* Exact Custom Brand Logo */}
          <button
            onClick={() => setView('catalog')}
            className="flex items-center justify-center focus:outline-none hover:opacity-85 transition"
            aria-label="Accueil TryOn"
          >
            <TryOnLogo className="h-11 w-auto" />
          </button>

          {/* Right Action Icons: Favorites & Cart with live badges */}
          <div className="w-16 flex items-center justify-end gap-4">
            <button
              onClick={() => setView('favorites')}
              className="relative p-1 text-black hover:opacity-60 transition"
              aria-label="Mes Favoris"
            >
              <Heart
                size={21}
                strokeWidth={1.75}
                fill={
                  view === 'favorites' || favorites.length > 0
                    ? '#000000'
                    : 'none'
                }
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setView('cart')}
              className="relative p-1 text-black hover:opacity-60 transition"
              aria-label="Mon Panier"
            >
              <ShoppingBag
                size={21}
                strokeWidth={1.75}
                fill={view === 'cart' ? '#000000' : 'none'}
              />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* MAIN VIEWPORT */}
        <main className="flex-1 flex flex-col">
          {/* 1. HOME CATALOG VIEW */}
          {view === 'catalog' && (
            <div className="flex-1 flex flex-col">
              {/* Minimalist B2B Sub-banner */}
              <div className="bg-[#F4F4F4] border-b border-neutral-200 px-5 py-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                    Cabine Digitale B2B • ZARA Studio
                  </p>
                  <p className="text-xs font-medium text-black mt-0.5">
                    Sélectionnez une pièce à essayer sur votre photo
                  </p>
                </div>
                <Sparkles size={16} className="text-black shrink-0" />
              </div>

              {/* 2-Column Editorial Product Grid */}
              <div className="p-4 grid grid-cols-2 gap-x-3.5 gap-y-6">
                {catalog.map((item) => {
                  const isFav = favorites.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="group flex flex-col bg-white"
                    >
                      <div
                        onClick={() => openTryOnForProduct(item)}
                        className="relative aspect-[3/4] bg-[#EFEFEF] mb-2.5 overflow-hidden cursor-pointer border border-neutral-100"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Reference Tag */}
                        <span className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-mono tracking-wider text-neutral-700">
                          RÉF. {item.ref}
                        </span>

                        {/* Optional local JPG loader button so user can load their exact local JPG file if desired */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            productImageOverrideRefs.current[item.id]?.click();
                          }}
                          title="Charger votre fichier JPG local pour ce produit"
                          className="absolute top-2 left-2 p-1.5 bg-white/85 backdrop-blur-sm rounded-full text-neutral-600 hover:text-black hover:bg-white transition opacity-80 hover:opacity-100"
                        >
                          <Camera size={13} />
                        </button>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          ref={(el) =>
                            (productImageOverrideRefs.current[item.id] = el)
                          }
                          onChange={(e) =>
                            handleProductImageOverride(e, item.id)
                          }
                        />

                        {/* Favorite Toggle */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(e, item.id)}
                          aria-label="Ajouter aux favoris"
                          className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:scale-105 transition"
                        >
                          <Heart
                            size={15}
                            strokeWidth={1.75}
                            fill={isFav ? '#000000' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="flex flex-col flex-1">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-semibold">
                          {item.category}
                        </span>
                        <h2
                          onClick={() => openTryOnForProduct(item)}
                          className="text-[11px] font-bold uppercase tracking-wide text-black mt-0.5 mb-1 line-clamp-2 cursor-pointer hover:underline"
                        >
                          {item.name}
                        </h2>
                        <p className="text-xs font-semibold text-black mb-3">
                          {item.priceFormatted}
                        </p>

                        <button
                          onClick={() => openTryOnForProduct(item)}
                          className="mt-auto w-full py-2.5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-neutral-800 transition flex items-center justify-center gap-1.5"
                        >
                          <Sparkles size={13} />
                          Essayer en IA
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. VIRTUAL TRY-ON & AI IMAGE REFINEMENT VIEW */}
          {view === 'tryon' && selectedItem && (
            <div className="flex-1 flex flex-col bg-[#F4F4F4]">
              {/* Selected Zara Product Header Card */}
              <div className="bg-white border-b border-neutral-200 px-4 py-3 flex items-center gap-3.5">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-14 h-18 object-cover bg-[#EFEFEF] border border-neutral-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400">
                      RÉF. {selectedItem.ref}
                    </span>
                    <button
                      onClick={(e) => toggleFavorite(e, selectedItem.id)}
                      className="text-black hover:opacity-60"
                    >
                      <Heart
                        size={16}
                        fill={
                          favorites.includes(selectedItem.id)
                            ? '#000000'
                            : 'none'
                        }
                      />
                    </button>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-black truncate mt-0.5">
                    {selectedItem.name}
                  </h3>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-xs font-bold">
                      {selectedItem.priceFormatted}
                    </span>
                    {/* Size Selector */}
                    <div className="flex items-center gap-1">
                      {['S', 'M', 'L', 'XL'].map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`w-6 h-6 text-[10px] font-bold border transition ${
                            selectedSize === sz
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-neutral-300 hover:border-black'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-4">
                {/* Main Photo Upload & AI Render Canvas */}
                <div className="bg-white border border-neutral-200 relative overflow-hidden shadow-sm">
                  {!userUploadedPhoto ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[340px] flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:bg-neutral-50 transition border-2 border-dashed border-neutral-300 m-3"
                    >
                      <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center mb-4">
                        <Upload size={22} />
                      </div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-black mb-1.5">
                        Importer votre photo
                      </p>
                      <p className="text-xs text-neutral-500 max-w-[230px] leading-relaxed">
                        Aucune photo par défaut. Importez un portrait ou une
                        photo en pied pour visualiser ce vêtement sur vous.
                      </p>
                      <span className="mt-5 px-5 py-2.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest">
                        Choisir une image
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full min-h-[390px] bg-neutral-900 flex items-center justify-center">
                      <img
                        src={
                          generatedImage && !showOriginal
                            ? generatedImage
                            : userUploadedPhoto
                        }
                        alt="Aperçu cabine virtuelle"
                        className={`w-full max-h-[480px] object-contain transition-all duration-500 ${
                          isProcessing ? 'opacity-40 blur-sm' : 'opacity-100'
                        }`}
                      />

                      {/* Top Status Pill */}
                      <div className="absolute top-3 left-3 flex items-center gap-2 z-20">
                        <span className="bg-black/80 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                          {generatedImage && !showOriginal
                            ? 'Rendu IA Généré'
                            : 'Photo Originale'}
                        </span>
                      </div>

                      {/* Change Photo Button */}
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow hover:bg-white transition z-20"
                      >
                        Changer photo
                      </button>

                      {/* Hold to Compare Avant / Après */}
                      {generatedImage && !isProcessing && (
                        <button
                          type="button"
                          onPointerDown={() => setShowOriginal(true)}
                          onPointerUp={() => setShowOriginal(false)}
                          onPointerLeave={() => setShowOriginal(false)}
                          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/85 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg select-none active:scale-95 transition z-20"
                        >
                          <Eye size={14} />
                          Maintenir : Avant / Après
                        </button>
                      )}

                      {/* Processing Overlay */}
                      {isProcessing && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 p-6 text-center">
                          <div className="absolute top-0 left-0 w-full h-1 bg-white shadow-[0_0_20px_#fff] animate-scan" />
                          <Loader2
                            size={36}
                            className="text-white animate-spin mb-3"
                          />
                          <p className="text-white text-xs font-bold uppercase tracking-widest bg-black/70 px-4 py-2 backdrop-blur-sm">
                            Génération haute définition en cours...
                          </p>
                        </div>
                      )}

                      {/* Error Banner */}
                      {errorMsg && (
                        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-6 text-center z-40">
                          <AlertCircle
                            size={28}
                            className="text-white mb-2"
                          />
                          <p className="text-white text-xs leading-relaxed mb-4">
                            {errorMsg}
                          </p>
                          <button
                            onClick={() => setErrorMsg('')}
                            className="px-5 py-2 border border-white text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition"
                          >
                            Fermer
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleUserPhotoUpload}
                  />
                </div>

                {/* MIX & MATCH WARDROBE (Combine personal clothes with Zara item) */}
                <div className="bg-white border border-neutral-200 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5">
                        <SlidersHorizontal size={13} />
                        Mix & Match — Vos Vêtements
                      </h4>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        Importez vos pantalons ou accessoires et cochez ceux à
                        combiner avec l&apos;article Zara.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => personalFileInputRef.current?.click()}
                      className="px-3 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 hover:bg-neutral-800 transition shrink-0"
                    >
                      <Plus size={13} />
                      Ajouter
                    </button>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={personalFileInputRef}
                    onChange={handlePersonalItemUpload}
                  />

                  {personalItems.length === 0 ? (
                    <div
                      onClick={() => personalFileInputRef.current?.click()}
                      className="mt-3 py-3 px-4 border border-dashed border-neutral-300 text-center cursor-pointer hover:bg-neutral-50 transition"
                    >
                      <p className="text-[11px] text-neutral-500">
                        + Importer un pantalon, une paire de chaussures ou un
                        haut personnel
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {personalItems.map((pItem) => (
                        <div
                          key={pItem.id}
                          onClick={() => togglePersonalItem(pItem.id)}
                          className={`relative border cursor-pointer transition overflow-hidden ${
                            pItem.selected
                              ? 'border-black ring-1 ring-black'
                              : 'border-neutral-200 opacity-60'
                          }`}
                        >
                          <div className="aspect-square bg-neutral-100">
                            <img
                              src={pItem.base64}
                              alt={pItem.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-1.5 bg-white flex items-center justify-between gap-1">
                            <span className="text-[9px] font-semibold truncate">
                              {pItem.name}
                            </span>
                            {pItem.selected ? (
                              <CheckSquare size={13} className="shrink-0" />
                            ) : (
                              <Square
                                size={13}
                                className="text-neutral-400 shrink-0"
                              />
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removePersonalItem(pItem.id);
                            }}
                            className="absolute top-1 right-1 bg-black/75 text-white p-1 rounded-full hover:bg-red-600 transition"
                            aria-label="Supprimer pièce personnelle"
                          >
                            <X size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Primary AI Generation & Add to Cart Buttons */}
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      runGeminiTryOn({
                        customInstruction: chatInput,
                        isRefinement: false
                      })
                    }
                    disabled={!userUploadedPhoto || isProcessing}
                    className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-800 transition disabled:opacity-40 flex items-center justify-center gap-2 shadow-md"
                  >
                    <Sparkles size={15} />
                    {isProcessing
                      ? 'Génération en cours...'
                      : generatedImage
                      ? 'Regénérer la tenue complète'
                      : "Générer l'essayage IA"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(selectedItem)}
                    className="w-full py-3.5 bg-white border border-black text-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-black hover:text-white transition flex items-center justify-center gap-2"
                  >
                    {addedFeedback ? (
                      <>
                        <Check size={15} /> Ajouté au panier ({selectedSize})
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={15} /> Ajouter au panier —{' '}
                        {selectedItem.priceFormatted}
                      </>
                    )}
                  </button>
                </div>

                {/* SPECIALIZED AI IMAGE EDITOR CHAT */}
                <div className="bg-white border border-black flex flex-col shadow-sm">
                  <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between bg-neutral-950 text-white">
                    <div className="flex items-center gap-2">
                      <MessageSquare size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
                        Assistant Retouche Studio IA
                      </span>
                    </div>
                    <span className="text-[9px] text-neutral-400 uppercase tracking-wider">
                      Édition Image
                    </span>
                  </div>

                  {/* Chat Messages Feed */}
                  <div className="p-3.5 max-h-52 overflow-y-auto flex flex-col gap-2.5 bg-[#FAFAFA]">
                    {chatHistory.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`text-xs leading-relaxed px-3.5 py-2.5 max-w-[88%] ${
                          msg.role === 'user'
                            ? 'bg-black text-white self-end font-medium'
                            : 'bg-white border border-neutral-200 text-neutral-800 self-start'
                        }`}
                      >
                        {msg.text}
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Quick Styling Suggestion Chips */}
                  <div className="px-3 py-2 border-t border-neutral-100 flex gap-1.5 overflow-x-auto bg-white">
                    {quickPrompts.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        disabled={isProcessing}
                        onClick={() => {
                          setChatInput(chip);
                        }}
                        className="shrink-0 text-[10px] px-2.5 py-1 bg-[#F4F4F4] hover:bg-black hover:text-white text-neutral-700 transition font-medium"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  {/* Chat Input Form */}
                  <form
                    onSubmit={handleSendChatInstruction}
                    className="p-2.5 border-t border-neutral-200 flex items-center gap-2 bg-white"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ex: Ouvre le manteau, ajuste la longueur..."
                      disabled={isProcessing}
                      className="flex-1 text-xs px-3 py-2.5 bg-[#F4F4F4] focus:bg-white border border-transparent focus:border-black outline-none transition"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim() || isProcessing}
                      className="p-2.5 bg-black text-white hover:bg-neutral-800 disabled:opacity-40 transition"
                      aria-label="Envoyer instruction"
                    >
                      <Send size={15} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* 3. DEDICATED FAVORITES VIEW */}
          {view === 'favorites' && (
            <div className="flex-1 flex flex-col">
              <div className="px-5 py-5 border-b border-neutral-200 bg-[#F4F4F4]">
                <h2 className="text-lg font-black uppercase tracking-tight">
                  Mes Favoris
                </h2>
                <p className="text-[11px] text-neutral-500 uppercase tracking-widest mt-0.5">
                  {favorites.length} article{favorites.length > 1 ? 's' : ''}{' '}
                  enregistré{favorites.length > 1 ? 's' : ''}
                </p>
              </div>

              {favorites.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <Heart
                    size={36}
                    strokeWidth={1.2}
                    className="text-neutral-300 mb-3"
                  />
                  <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
                    Votre liste de favoris est vide
                  </p>
                  <p className="text-xs text-neutral-400 max-w-[230px] mb-6">
                    Cliquez sur le cœur d&apos;un article Zara pour le retrouver
                    ici.
                  </p>
                  <button
                    onClick={() => setView('catalog')}
                    className="px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest"
                  >
                    Découvrir la collection
                  </button>
                </div>
              ) : (
                <div className="p-4 grid grid-cols-2 gap-4">
                  {catalog
                    .filter((item) => favorites.includes(item.id))
                    .map((item) => (
                      <div key={item.id} className="flex flex-col bg-white">
                        <div className="relative aspect-[3/4] bg-[#EFEFEF] mb-2.5 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            onClick={() => openTryOnForProduct(item)}
                            className="w-full h-full object-cover cursor-pointer"
                          />
                          <button
                            onClick={(e) => toggleFavorite(e, item.id)}
                            className="absolute top-2 right-2 p-2 bg-white/90 rounded-full shadow-sm"
                            aria-label="Retirer des favoris"
                          >
                            <Heart size={15} fill="#000000" />
                          </button>
                        </div>

                        <h3 className="text-[11px] font-bold uppercase tracking-wide line-clamp-2 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-xs font-semibold mb-3">
                          {item.priceFormatted}
                        </p>

                        <div className="mt-auto flex flex-col gap-1.5">
                          <button
                            onClick={() => openTryOnForProduct(item)}
                            className="w-full py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition flex items-center justify-center gap-1"
                          >
                            <Sparkles size={12} /> Essayer
                          </button>
                          <button
                            onClick={() => {
                              handleAddToCart(item);
                              setView('cart');
                            }}
                            className="w-full py-2 border border-black text-black text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition"
                          >
                            + Panier
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* 4. DEDICATED CART VIEW WITH PAYMENT MAINTENANCE FLOW */}
          {view === 'cart' && (
            <div className="flex-1 flex flex-col">
              <div className="px-5 py-5 border-b border-neutral-200 bg-[#F4F4F4]">
                <h2 className="text-lg font-black uppercase tracking-tight">
                  Votre Panier
                </h2>
                <p className="text-[11px] text-neutral-500 uppercase tracking-widest mt-0.5">
                  {totalCartItems} article{totalCartItems > 1 ? 's' : ''}
                </p>
              </div>

              <div className="flex-1 p-4 flex flex-col gap-3.5 overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    <ShoppingBag
                      size={36}
                      strokeWidth={1.2}
                      className="text-neutral-300 mb-3"
                    />
                    <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
                      Votre panier est vide
                    </p>
                    <button
                      onClick={() => setView('catalog')}
                      className="mt-4 px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest"
                    >
                      Retourner au catalogue
                    </button>
                  </div>
                ) : (
                  cart.map((entry) => {
                    const product = catalog.find(
                      (p) => p.id === entry.productId
                    );
                    if (!product) return null;
                    return (
                      <div
                        key={entry.cartId}
                        className="flex gap-3.5 p-3 bg-white border border-neutral-200 items-center"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-26 object-cover bg-[#EFEFEF] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="text-[11px] font-bold uppercase tracking-wide text-black line-clamp-2">
                              {product.name}
                            </h3>
                            <button
                              onClick={() => removeFromCart(entry.cartId)}
                              className="text-neutral-400 hover:text-black p-1"
                              aria-label="Supprimer l'article"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="text-[10px] text-neutral-500 uppercase tracking-wider mt-1">
                            Taille : <strong>{entry.size}</strong> • Réf.{' '}
                            {product.ref}
                          </p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-neutral-300">
                              <button
                                onClick={() =>
                                  updateCartQuantity(entry.cartId, -1)
                                }
                                className="px-2.5 py-1 text-xs font-bold hover:bg-neutral-100"
                              >
                                -
                              </button>
                              <span className="px-2.5 py-1 text-xs font-bold">
                                {entry.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateCartQuantity(entry.cartId, 1)
                                }
                                className="px-2.5 py-1 text-xs font-bold hover:bg-neutral-100"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-xs font-bold">
                              {(product.price * entry.quantity)
                                .toFixed(2)
                                .replace('.', ',')}{' '}
                              €
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Sticky Bottom Checkout Bar (shown when >= 1 item in cart) */}
              {cart.length > 0 && (
                <div className="p-5 bg-white border-t border-black sticky bottom-0 z-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold">
                      Livraison Standard
                    </span>
                    <span className="text-xs font-semibold uppercase">
                      Gratuite
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Total TTC
                    </span>
                    <span className="text-xl font-black">
                      {totalCartPrice.toFixed(2).replace('.', ',')} €
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMaintenanceModal(true)}
                    className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition flex items-center justify-center gap-2 shadow-lg"
                  >
                    Procéder au paiement
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>
          )}
        </main>

        {/* PAYMENT MAINTENANCE MODAL */}
        {showMaintenanceModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-5">
            <div className="bg-white border border-black max-w-sm w-full p-6 text-center shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={24} className="text-black" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-widest mb-2">
                Information Paiement
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed mb-6">
                Le service de paiement est actuellement en maintenance. Veuillez
                réessayer ultérieurement.
              </p>
              <button
                type="button"
                onClick={() => setShowMaintenanceModal(false)}
                className="w-full py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes scan {
              0% { top: 0%; }
              50% { top: 100%; }
              100% { top: 0%; }
            }
            .animate-scan {
              animation: scan 2.2s linear infinite;
            }
          `
        }}
      />
    </div>
  );
}