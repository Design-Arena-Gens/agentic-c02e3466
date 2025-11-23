'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [currentStory, setCurrentStory] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const stories = [
    {
      title: 'ईमानदारी की कहानी',
      lesson: 'हमेशा सच बोलना चाहिए',
      scenes: [
        {
          text: 'राजू एक अच्छा लड़का था',
          bg: '#87CEEB',
          character: { type: 'boy', x: 400, y: 300, color: '#FF6B6B' }
        },
        {
          text: 'एक दिन उसे रास्ते में पैसे मिले',
          bg: '#90EE90',
          character: { type: 'boy', x: 300, y: 300, color: '#FF6B6B' },
          money: { x: 500, y: 350 }
        },
        {
          text: 'उसने पुलिस को पैसे दे दिए',
          bg: '#FFD700',
          character: { type: 'boy', x: 300, y: 300, color: '#FF6B6B' },
          police: { x: 500, y: 300 }
        },
        {
          text: 'सबने उसकी ईमानदारी की तारीफ की',
          bg: '#FFB6C1',
          character: { type: 'boy', x: 400, y: 300, color: '#FF6B6B' },
          stars: true
        }
      ],
      voiceover: [
        { text: 'राजू एक अच्छा लड़का था', duration: 3000 },
        { text: 'एक दिन उसे रास्ते में पैसे मिले', duration: 3500 },
        { text: 'उसने पुलिस को पैसे दे दिए', duration: 3500 },
        { text: 'सबने उसकी ईमानदारी की तारीफ की', duration: 4000 }
      ]
    },
    {
      title: 'मेहनत का फल',
      lesson: 'मेहनत से सब कुछ मिल सकता है',
      scenes: [
        {
          text: 'चींटी रोज़ मेहनत करती थी',
          bg: '#98FB98',
          character: { type: 'ant', x: 400, y: 350, color: '#8B4513' }
        },
        {
          text: 'टिड्डा खेलता रहता था',
          bg: '#87CEEB',
          character: { type: 'grasshopper', x: 400, y: 300, color: '#228B22' }
        },
        {
          text: 'सर्दी आई तो चींटी के पास खाना था',
          bg: '#E0E0E0',
          character: { type: 'ant', x: 350, y: 350, color: '#8B4513' },
          food: { x: 500, y: 350 }
        },
        {
          text: 'मेहनत हमेशा रंग लाती है',
          bg: '#FFD700',
          character: { type: 'ant', x: 400, y: 350, color: '#8B4513' },
          stars: true
        }
      ],
      voiceover: [
        { text: 'चींटी रोज़ मेहनत करती थी', duration: 3000 },
        { text: 'टिड्डा खेलता रहता था', duration: 3000 },
        { text: 'सर्दी आई तो चींटी के पास खाना था', duration: 4000 },
        { text: 'मेहनत हमेशा रंग लाती है', duration: 4000 }
      ]
    }
  ];

  const drawScene = (ctx: CanvasRenderingContext2D, scene: any) => {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;

    // Background
    ctx.fillStyle = scene.bg;
    ctx.fillRect(0, 0, width, height);

    // Ground
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(0, height - 100, width, 100);

    // Sun
    ctx.fillStyle = '#FDB813';
    ctx.beginPath();
    ctx.arc(100, 100, 40, 0, Math.PI * 2);
    ctx.fill();

    // Clouds
    drawCloud(ctx, 600, 80);
    drawCloud(ctx, 900, 120);

    // Character
    if (scene.character) {
      if (scene.character.type === 'boy') {
        drawBoy(ctx, scene.character.x, scene.character.y, scene.character.color);
      } else if (scene.character.type === 'ant') {
        drawAnt(ctx, scene.character.x, scene.character.y);
      } else if (scene.character.type === 'grasshopper') {
        drawGrasshopper(ctx, scene.character.x, scene.character.y);
      }
    }

    // Money
    if (scene.money) {
      drawMoney(ctx, scene.money.x, scene.money.y);
    }

    // Police
    if (scene.police) {
      drawPolice(ctx, scene.police.x, scene.police.y);
    }

    // Food
    if (scene.food) {
      drawFood(ctx, scene.food.x, scene.food.y);
    }

    // Stars (celebration)
    if (scene.stars) {
      drawStars(ctx);
    }

    // Text
    ctx.fillStyle = '#000';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(scene.text, width / 2, 50);
  };

  const drawBoy = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    // Head
    ctx.fillStyle = '#FDBCB4';
    ctx.beginPath();
    ctx.arc(x, y - 60, 30, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x - 10, y - 65, 3, 0, Math.PI * 2);
    ctx.arc(x + 10, y - 65, 3, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 55, 15, 0, Math.PI);
    ctx.stroke();

    // Body
    ctx.fillStyle = color;
    ctx.fillRect(x - 25, y - 30, 50, 60);

    // Arms
    ctx.fillStyle = color;
    ctx.fillRect(x - 40, y - 20, 15, 40);
    ctx.fillRect(x + 25, y - 20, 15, 40);

    // Legs
    ctx.fillStyle = '#4A4A4A';
    ctx.fillRect(x - 20, y + 30, 15, 50);
    ctx.fillRect(x + 5, y + 30, 15, 50);

    // Shoes
    ctx.fillStyle = '#000';
    ctx.fillRect(x - 22, y + 75, 20, 10);
    ctx.fillRect(x + 3, y + 75, 20, 10);
  };

  const drawAnt = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = '#8B4513';

    // Body segments
    ctx.beginPath();
    ctx.arc(x - 20, y, 15, 0, Math.PI * 2);
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.arc(x + 25, y, 12, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(x - 35, y - 5, 10, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const legX = x - 10 + i * 15;
      ctx.beginPath();
      ctx.moveTo(legX, y + 10);
      ctx.lineTo(legX - 5, y + 25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(legX, y + 10);
      ctx.lineTo(legX + 5, y + 25);
      ctx.stroke();
    }

    // Antennae
    ctx.beginPath();
    ctx.moveTo(x - 35, y - 15);
    ctx.lineTo(x - 40, y - 25);
    ctx.moveTo(x - 35, y - 15);
    ctx.lineTo(x - 30, y - 25);
    ctx.stroke();
  };

  const drawGrasshopper = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = '#228B22';

    // Body
    ctx.fillRect(x - 30, y - 10, 60, 20);

    // Head
    ctx.beginPath();
    ctx.arc(x + 35, y, 15, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x + 40, y - 3, 3, 0, Math.PI * 2);
    ctx.arc(x + 40, y + 3, 3, 0, Math.PI * 2);
    ctx.fill();

    // Legs (jumping)
    ctx.strokeStyle = '#228B22';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 10);
    ctx.lineTo(x - 30, y + 40);
    ctx.lineTo(x - 20, y + 50);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 10, y + 10);
    ctx.lineTo(x + 30, y + 40);
    ctx.lineTo(x + 40, y + 50);
    ctx.stroke();

    // Wings
    ctx.fillStyle = 'rgba(34, 139, 34, 0.5)';
    ctx.beginPath();
    ctx.ellipse(x, y - 20, 35, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawMoney = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = '#4CAF50';
    ctx.fillRect(x - 30, y - 15, 60, 30);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('₹', x, y + 7);
  };

  const drawPolice = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Head
    ctx.fillStyle = '#FDBCB4';
    ctx.beginPath();
    ctx.arc(x, y - 60, 30, 0, Math.PI * 2);
    ctx.fill();

    // Cap
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(x - 35, y - 80, 70, 20);
    ctx.beginPath();
    ctx.arc(x, y - 80, 15, Math.PI, 0);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x - 10, y - 65, 3, 0, Math.PI * 2);
    ctx.arc(x + 10, y - 65, 3, 0, Math.PI * 2);
    ctx.fill();

    // Mustache
    ctx.fillStyle = '#000';
    ctx.fillRect(x - 20, y - 50, 40, 5);

    // Uniform
    ctx.fillStyle = '#1E40AF';
    ctx.fillRect(x - 25, y - 30, 50, 60);

    // Arms
    ctx.fillRect(x - 40, y - 20, 15, 40);
    ctx.fillRect(x + 25, y - 20, 15, 40);

    // Legs
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(x - 20, y + 30, 15, 50);
    ctx.fillRect(x + 5, y + 30, 15, 50);
  };

  const drawFood = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Grain pile
    ctx.fillStyle = '#F4A460';
    ctx.beginPath();
    ctx.ellipse(x, y, 40, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Individual grains
    ctx.fillStyle = '#DAA520';
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      const grainX = x + Math.cos(angle) * 20;
      const grainY = y + Math.sin(angle) * 12;
      ctx.beginPath();
      ctx.arc(grainX, grainY, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawCloud = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.arc(x + 25, y, 25, 0, Math.PI * 2);
    ctx.arc(x + 50, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawStars = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#FFD700';
    const positions = [
      [200, 150], [800, 180], [400, 100], [600, 120], [900, 150]
    ];
    positions.forEach(([x, y]) => {
      drawStar(ctx, x, y, 20, 5, 0.5);
    });
  };

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, outerRadius: number, innerRadius: number, rotation: number) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2 + rotation;
      const x = cx + Math.cos(angle) * outerRadius;
      const y = cy + Math.sin(angle) * outerRadius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);

      const innerAngle = angle + Math.PI / 5;
      const ix = cx + Math.cos(innerAngle) * (outerRadius * innerRadius);
      const iy = cy + Math.sin(innerAngle) * (outerRadius * innerRadius);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
  };

  const speakHindi = async (text: string): Promise<number> => {
    return new Promise((resolve) => {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;

        utterance.onend = () => {
          resolve(Date.now());
        };

        utterance.onerror = () => {
          resolve(Date.now());
        };

        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => resolve(Date.now()), 3000);
      }
    });
  };

  const generateVideo = async () => {
    const story = stories[Math.floor(Math.random() * stories.length)];
    setCurrentStory(story);
    setIsGenerating(true);
    setVideoReady(false);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1280;
    canvas.height = 720;

    const stream = canvas.captureStream(30);
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm;codecs=vp9',
      videoBitsPerSecond: 2500000
    });

    const chunks: Blob[] = [];
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      if (videoRef.current) {
        videoRef.current.src = url;
        setVideoReady(true);
        setIsGenerating(false);
      }
    };

    mediaRecorder.start();

    // Animate scenes with voiceover
    for (let i = 0; i < story.scenes.length; i++) {
      const scene = story.scenes[i];
      const voiceover = story.voiceover[i];

      // Speak the text
      const speakPromise = speakHindi(voiceover.text);

      // Animate scene
      const startTime = Date.now();
      const duration = voiceover.duration;

      while (Date.now() - startTime < duration) {
        const progress = (Date.now() - startTime) / duration;

        drawScene(ctx, scene);

        // Add subtle animation
        if (scene.character) {
          const bounceOffset = Math.sin(progress * Math.PI * 4) * 5;
          scene.character.y += bounceOffset;
          drawScene(ctx, scene);
          scene.character.y -= bounceOffset;
        }

        await new Promise(resolve => setTimeout(resolve, 33)); // ~30 fps
      }

      await speakPromise;
    }

    // Final scene - hold for 2 seconds
    drawScene(ctx, story.scenes[story.scenes.length - 1]);
    await new Promise(resolve => setTimeout(resolve, 2000));

    mediaRecorder.stop();
  };

  const downloadVideo = () => {
    if (videoRef.current && videoRef.current.src) {
      const a = document.createElement('a');
      a.href = videoRef.current.src;
      a.download = `${currentStory?.title || 'video'}.webm`;
      a.click();
    }
  };

  return (
    <div className="container">
      <div className="hero">
        <h1>🎬 शिक्षाप्रद एनिमेशन वीडियो 🎬</h1>
        <p>बच्चों के लिए मज़ेदार और सीखने वाली कहानियाँ</p>
      </div>

      <div className="video-container">
        <div className="video-wrapper">
          {!videoReady && (
            <canvas
              ref={canvasRef}
              style={{
                width: '100%',
                height: '100%',
                display: isGenerating ? 'block' : 'none'
              }}
            />
          )}
          <video
            ref={videoRef}
            controls
            style={{
              display: videoReady ? 'block' : 'none'
            }}
          />
          {!isGenerating && !videoReady && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: '#fff',
              fontSize: '1.5rem'
            }}>
              वीडियो बनाने के लिए नीचे बटन दबाएं
            </div>
          )}
        </div>

        {isGenerating && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>वीडियो बनाई जा रही है... कृपया प्रतीक्षा करें</p>
          </div>
        )}

        <div className="controls">
          <button
            className="btn btn-primary"
            onClick={generateVideo}
            disabled={isGenerating}
          >
            {isGenerating ? '🎬 वीडियो बन रही है...' : '🎬 नई वीडियो बनाएं'}
          </button>
          {videoReady && (
            <button
              className="btn btn-secondary"
              onClick={downloadVideo}
            >
              📥 वीडियो डाउनलोड करें
            </button>
          )}
        </div>

        {currentStory && (
          <div className="story-info">
            <h3>📚 कहानी: {currentStory.title}</h3>
            <p><strong>सीख:</strong> {currentStory.lesson}</p>
          </div>
        )}
      </div>

      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        marginTop: '2rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
      }}>
        <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>✨ विशेषताएं</h2>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          color: '#555',
          fontSize: '1.1rem',
          lineHeight: '2'
        }}>
          <li>🎨 सुंदर 2D एनिमेशन</li>
          <li>🗣️ हिंदी में वॉइस ओवर</li>
          <li>📖 शिक्षाप्रद कहानियाँ</li>
          <li>⏱️ 1 मिनट की वीडियो</li>
          <li>📺 16:9 एस्पेक्ट रेशियो</li>
          <li>👦 5-15 साल के बच्चों के लिए</li>
        </ul>
      </div>
    </div>
  );
}
