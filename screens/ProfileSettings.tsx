
import React, { useState, useRef, useEffect } from 'react';

interface ProfileSettingsProps {
  onBack: () => void;
  onSave: () => void;
  onLogout: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ onBack, onSave, onLogout }) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('https://picsum.photos/seed/alex/300');
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const toggleSheet = () => setIsSheetOpen(!isSheetOpen);

  // Limpieza de memoria
  useEffect(() => {
    return () => {
      stopCamera();
      if (avatarUrl.startsWith('blob:')) {
        URL.revokeObjectURL(avatarUrl);
      }
    };
  }, [avatarUrl]);

  // --- LÓGICA DE CÁMARA REAL ---
  const startCamera = async () => {
    setIsSheetOpen(false);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accediendo a la cámara:", err);
      alert("No se pudo acceder a la cámara. Por favor, verifica los permisos.");
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        // Dibujar el frame actual del video en el canvas
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setAvatarUrl(dataUrl);
        stopCamera();
      }
    }
  };

  const switchCamera = () => {
    stopCamera();
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    setTimeout(startCamera, 100);
  };

  // --- LÓGICA DE GALERÍA ---
  const openGallery = () => {
    galleryInputRef.current?.click();
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
      setIsSheetOpen(false);
      e.target.value = '';
    }
  };

  const deletePhoto = () => {
    setAvatarUrl('https://ui-avatars.com/api/?name=Alejandro+Martinez&background=135bec&color=fff&size=300');
    setIsSheetOpen(false);
  };

  return (
    <div className={`flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-colors duration-300 ${isSheetOpen || isCameraActive ? 'overflow-hidden h-screen' : ''}`}>
      
      {/* Input de Galería oculto */}
      <input 
        type="file" 
        ref={galleryInputRef} 
        accept="image/*" 
        className="hidden" 
        onChange={handleGalleryChange} 
      />

      {/* --- VISOR DE CÁMARA ACTIVA --- */}
      {isCameraActive && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="flex-1 object-cover w-full h-full"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          {/* Controles de la cámara */}
          <div className="absolute bottom-0 left-0 right-0 p-8 pb-12 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent">
            <button 
              onClick={stopCamera}
              className="size-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            
            <button 
              onClick={takePhoto}
              className="size-20 rounded-full border-4 border-white p-1"
            >
              <div className="size-full rounded-full bg-white active:scale-90 transition-transform"></div>
            </button>
            
            <button 
              onClick={switchCamera}
              className="size-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white"
            >
              <span className="material-symbols-outlined text-3xl">flip_camera_ios</span>
            </button>
          </div>
        </div>
      )}

      {/* Background Decor */}
      <div className="fixed top-0 right-0 -z-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-4 py-2 flex items-center justify-between sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <button onClick={onBack} className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
          <span className="material-symbols-outlined text-2xl font-bold">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Ajustes de Perfil</h1>
        <button 
          onClick={onSave}
          className="bg-primary text-white px-7 py-2.5 rounded-full font-black text-sm shadow-lg shadow-primary/25 active:scale-95 transition-all"
        >
          Guardar
        </button>
      </header>

      <main className={`flex-1 overflow-y-auto no-scrollbar pb-32 transition-all duration-300 ${isSheetOpen ? 'blur-sm grayscale-[0.2] opacity-50 scale-[0.98]' : ''}`}>
        {/* Avatar Section */}
        <section className="flex flex-col items-center py-10">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full ring-4 ring-primary/20 overflow-hidden bg-primary/10 relative shadow-2xl transition-transform group-hover:scale-105 duration-300">
              <img 
                alt="Profile" 
                className="w-full h-full object-cover" 
                src={avatarUrl} 
              />
            </div>
            <button 
              onClick={toggleSheet}
              className="absolute bottom-0 right-0 size-11 bg-primary text-white rounded-full border-4 border-background-light dark:border-background-dark flex items-center justify-center shadow-lg active:scale-90 transition-transform z-10"
            >
              <span className="material-symbols-outlined text-xl">photo_camera</span>
            </button>
          </div>
          
          <div className="mt-8 flex items-center gap-4 px-5 py-2.5 bg-success/10 text-success rounded-2xl border border-success/20">
            <span className="material-symbols-outlined text-sm fill-icon">verified</span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Identidad Verificada</span>
          </div>
        </section>

        {/* Form Fields Section */}
        <div className="px-6 space-y-12">
          {/* Personal Info */}
          <section className="space-y-6">
            <h2 className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.25em] mb-4 ml-1">Información personal</h2>
            
            <div className="bg-white dark:bg-slate-800/50 rounded-[28px] p-6.5 border border-slate-200 dark:border-slate-700/50 shadow-md transition-all">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 block">Nombre Completo</label>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="material-symbols-outlined text-slate-400 text-2xl">badge</span>
                  <input 
                    className="bg-transparent border-none p-0 text-lg focus:ring-0 w-full font-extrabold text-slate-900 dark:text-white outline-none" 
                    readOnly 
                    type="text" 
                    defaultValue="Alejandro Martínez Silva" 
                  />
                  <span className="material-symbols-outlined text-success text-2xl fill-icon">check_circle</span>
                </div>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-xl">lock</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-[28px] p-6.5 border border-slate-200 dark:border-slate-700/50 shadow-md transition-all">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 block">RUT / ID Nacional</label>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="material-symbols-outlined text-slate-400 text-2xl">fingerprint</span>
                  <input 
                    className="bg-transparent border-none p-0 text-lg focus:ring-0 w-full font-extrabold text-slate-900 dark:text-white outline-none" 
                    readOnly 
                    type="text" 
                    defaultValue="12.345.678-9" 
                  />
                </div>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-xl">lock</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-[28px] p-6.5 border border-slate-200 dark:border-slate-700/50 shadow-md transition-all hover:border-primary/40 group">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 block">Alias (Público)</label>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="material-symbols-outlined text-slate-400 text-2xl group-hover:text-primary transition-colors">alternate_email</span>
                  <div className="flex items-center gap-1 flex-1">
                    <span className="text-slate-400 font-extrabold text-lg">@</span>
                    <input 
                      className="bg-transparent border-none p-0 text-lg focus:ring-0 w-full font-extrabold text-slate-900 dark:text-white outline-none" 
                      type="text" 
                      defaultValue="AlexMS_P2P" 
                    />
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary text-2xl">edit</span>
              </div>
            </div>
          </section>

          {/* Contact Info */}
          <section className="space-y-6">
            <h2 className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.25em] mb-4 ml-1">Información de contacto</h2>
            
            <div className="bg-white dark:bg-slate-800/50 rounded-[28px] p-6.5 border border-slate-200 dark:border-slate-700/50 shadow-md transition-all hover:border-primary/40 group">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 block">Correo Electrónico</label>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="material-symbols-outlined text-slate-400 text-2xl group-hover:text-primary transition-colors">mail</span>
                  <input 
                    className="bg-transparent border-none p-0 text-lg focus:ring-0 w-full font-extrabold text-slate-900 dark:text-white outline-none" 
                    type="email" 
                    defaultValue="amartinez@email.com" 
                  />
                  <span className="material-symbols-outlined text-success text-2xl fill-icon">check_circle</span>
                </div>
                <span className="material-symbols-outlined text-primary text-2xl">edit</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-[28px] p-6.5 border border-slate-200 dark:border-slate-700/50 shadow-md transition-all hover:border-primary/40 group">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 block">Número de Teléfono</label>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="material-symbols-outlined text-slate-400 text-2xl group-hover:text-primary transition-colors">call</span>
                  <input 
                    className="bg-transparent border-none p-0 text-lg focus:ring-0 w-full font-extrabold text-slate-900 dark:text-white outline-none" 
                    type="tel" 
                    defaultValue="+34 612 345 678" 
                  />
                </div>
                <span className="material-symbols-outlined text-primary text-2xl">edit</span>
              </div>
            </div>
          </section>

          {/* Logout Section */}
          <section className="pt-8">
            <button 
              onClick={onLogout}
              className="w-full py-5 text-red-600 dark:text-red-400 font-black text-xs uppercase tracking-[0.2em] bg-red-500/5 hover:bg-red-500/10 rounded-3xl border border-red-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <span className="material-symbols-outlined font-bold">logout</span>
              Cerrar Sesión
            </button>
          </section>
        </div>
      </main>

      {/* Bottom Sheet Modal (iOS Style) */}
      {isSheetOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm transition-opacity duration-300"
            onClick={toggleSheet}
          ></div>
          
          <div className="fixed bottom-0 left-0 right-0 z-[70] px-3 pb-8 max-w-[430px] mx-auto animate-in slide-in-from-bottom duration-300 ease-out">
            <div className="bg-white/90 dark:bg-[#1c1c1e]/95 backdrop-blur-xl rounded-[28px] overflow-hidden mb-2 shadow-2xl">
              <button 
                className="w-full py-5 px-6 flex items-center justify-between active:bg-slate-200 dark:active:bg-slate-800 transition-colors border-b border-slate-200/50 dark:border-white/10 group"
                onClick={startCamera}
              >
                <span className="text-lg font-bold text-slate-900 dark:text-white">Tomar foto</span>
                <span className="material-symbols-outlined text-primary text-2xl">photo_camera</span>
              </button>
              
              <button 
                className="w-full py-5 px-6 flex items-center justify-between active:bg-slate-200 dark:active:bg-slate-800 transition-colors border-b border-slate-200/50 dark:border-white/10 group"
                onClick={openGallery}
              >
                <span className="text-lg font-bold text-slate-900 dark:text-white">Elegir de la galería</span>
                <span className="material-symbols-outlined text-primary text-2xl">photo_library</span>
              </button>
              
              <button 
                className="w-full py-5 px-6 flex items-center justify-between active:bg-slate-200 dark:active:bg-slate-800 transition-colors group"
                onClick={deletePhoto}
              >
                <span className="text-lg font-bold text-red-500">Eliminar foto actual</span>
                <span className="material-symbols-outlined text-red-500 text-2xl">delete</span>
              </button>
            </div>
            
            <button 
              onClick={toggleSheet}
              className="w-full py-5 px-6 bg-white dark:bg-[#1c1c1e] backdrop-blur-xl rounded-[28px] text-lg font-black text-primary active:bg-slate-200 dark:active:bg-slate-800 transition-all shadow-xl active:scale-[0.98]"
            >
              Cancelar
            </button>
          </div>
        </>
      )}

      {/* Indicador de Home iOS */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full z-50"></div>
      
      <style>{`
        @keyframes slide-in-from-bottom {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-in {
          animation-fill-mode: both;
        }
        .slide-in-from-bottom {
          animation-name: slide-in-from-bottom;
        }
      `}</style>
    </div>
  );
};

export default ProfileSettings;
