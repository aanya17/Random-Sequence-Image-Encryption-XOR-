import { useState, useRef } from 'react';
import { Upload, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      setSelectedImage(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedImage(files[0]);
    }
  };

  const handleEncrypt = () => {
    if (selectedImage) {
      setIsEncrypting(true);
      // Simulate encryption process
      setTimeout(() => {
        setIsEncrypting(false);
        setSelectedImage(null);
        // Reset the file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }, 3500);
    }
  };

  return (
    <div className="relative size-full min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#020617] overflow-hidden">
      {/* Binary pattern background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
        <div className="absolute inset-0 text-cyan-400 font-mono text-xs leading-relaxed whitespace-pre overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div key={i} className="opacity-20">
              {Array.from({ length: 200 })
                .map(() => Math.round(Math.random()))
                .join(' ')}
            </div>
          ))}
        </div>
      </div>

      {/* Subtle gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

      {/* Main content */}
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-2xl"
        >
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-[16px] blur-xl"></div>
          
          {/* Glass card */}
          <div className="relative bg-[#1E293B]/60 backdrop-blur-xl rounded-[16px] shadow-2xl border border-white/10 p-8 md:p-12">
            {/* Subtle inner glow */}
            <div className="absolute inset-0 rounded-[16px] bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-xl shadow-lg shadow-cyan-500/20">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                  Secure Image Encryption
                </h1>
                <p className="text-gray-400">
                  Upload your image and protect it with advanced encryption.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {isEncrypting ? (
                  <motion.div
                    key="encrypting"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center py-20"
                  >
                    {/* Animated spinner */}
                    <div className="relative mb-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="w-20 h-20 rounded-full border-4 border-gray-700 border-t-cyan-500 border-r-blue-500"
                      ></motion.div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 blur-xl"></div>
                    </div>

                    {/* Encrypting text with animated dots */}
                    <motion.div className="text-2xl font-semibold text-white mb-2 flex items-center gap-1">
                      <span>Encrypting</span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1] }}
                      >
                        .
                      </motion.span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1], delay: 0.2 }}
                      >
                        .
                      </motion.span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1], delay: 0.4 }}
                      >
                        .
                      </motion.span>
                    </motion.div>

                    <p className="text-gray-400">
                      Applying secure AES-256 encryption
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Upload area */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative cursor-pointer border-2 border-dashed rounded-xl p-12 transition-all duration-300 mb-6 ${
                        isDragging
                          ? 'border-cyan-500 bg-cyan-500/5'
                          : selectedImage
                          ? 'border-green-500/50 bg-green-500/5'
                          : 'border-gray-600 hover:border-cyan-500/50 bg-white/5'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      
                      <div className="flex flex-col items-center text-center">
                        <motion.div
                          animate={{
                            y: isDragging ? -8 : 0,
                            scale: isDragging ? 1.1 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                          className={`mb-4 ${
                            selectedImage ? 'text-green-500' : 'text-cyan-500'
                          }`}
                        >
                          <Upload className="w-12 h-12" strokeWidth={1.5} />
                        </motion.div>
                        
                        {selectedImage ? (
                          <>
                            <p className="text-lg font-medium text-white mb-1">
                              {selectedImage.name}
                            </p>
                            <p className="text-sm text-green-400">
                              Ready to encrypt
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-lg font-medium text-white mb-1">
                              Drag & Drop your image here
                            </p>
                            <p className="text-sm text-gray-400">
                              or click to browse
                            </p>
                          </>
                        )}
                      </div>
                    </motion.div>

                    {/* Encrypt button */}
                    <motion.button
                      whileHover={{ scale: selectedImage ? 1.02 : 1 }}
                      whileTap={{ scale: selectedImage ? 0.98 : 1 }}
                      onClick={handleEncrypt}
                      disabled={!selectedImage}
                      className={`relative w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 overflow-hidden ${
                        selectedImage
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40'
                          : 'bg-gray-700 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {/* Glow effect */}
                      {selectedImage && (
                        <motion.div
                          animate={{
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 blur-xl opacity-50"
                        ></motion.div>
                      )}
                      
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Lock className="w-5 h-5" />
                        Encrypt Image
                      </span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}