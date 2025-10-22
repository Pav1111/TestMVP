"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface VoiceRecorderProps {
  onTranscription: (text: string) => void;
  disabled?: boolean;
}

export function VoiceRecorder({ onTranscription, disabled = false }: VoiceRecorderProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Vérifier le support de la reconnaissance vocale
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      
      // Configuration
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'fr-FR';
      
      // Événements
      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setError(null);
      };
      
      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onTranscription(transcript);
        setIsListening(false);
      };
      
      recognitionRef.current.onerror = (event: any) => {
        console.error('Erreur de reconnaissance vocale:', event.error);
        setIsListening(false);
        
        switch (event.error) {
          case 'no-speech':
            setError('Aucune parole détectée. Essayez de parler plus fort.');
            break;
          case 'audio-capture':
            setError('Microphone non disponible. Vérifiez vos permissions.');
            break;
          case 'not-allowed':
            setError('Permission microphone refusée. Activez-la dans les paramètres.');
            break;
          case 'network':
            setError('Erreur réseau. Vérifiez votre connexion.');
            break;
          default:
            setError('Erreur de reconnaissance vocale. Réessayez.');
        }
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [onTranscription]);

  const startListening = () => {
    if (!isSupported) {
      setError('Reconnaissance vocale non supportée sur ce navigateur.');
      return;
    }
    
    try {
      recognitionRef.current?.start();
    } catch (err) {
      setError('Impossible de démarrer l\'enregistrement.');
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  if (!isSupported) {
    return (
      <button
        disabled
        className="p-2 rounded-lg bg-gray-200 text-gray-500 cursor-not-allowed"
        title="Reconnaissance vocale non supportée"
      >
        🎤
      </button>
    );
  }

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isListening ? stopListening : startListening}
        disabled={disabled}
        className={`p-2 rounded-lg transition-all duration-200 ${
          isListening
            ? "bg-red-500 text-white animate-pulse"
            : "bg-blue-500 text-white hover:bg-blue-600"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        title={isListening ? "Arrêter l'enregistrement" : "Commencer l'enregistrement vocal"}
      >
        🎤
      </motion.button>
      
      {/* Indicateur d'écoute */}
      {isListening && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full"
        />
      )}
      
      {/* Message d'erreur */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 mt-2 p-2 bg-red-100 text-red-700 text-xs rounded-lg shadow-lg z-10 max-w-xs"
        >
          {error}
          <button
            onClick={() => setError(null)}
            className="ml-2 text-red-500 hover:text-red-700"
          >
            ✕
          </button>
        </motion.div>
      )}
    </div>
  );
}
