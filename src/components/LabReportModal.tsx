import React, { useEffect } from 'react';
import { X, ShieldCheck, Download, ExternalLink, FileCheck2, Award } from 'lucide-react';

interface LabReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LabReportModal: React.FC<LabReportModalProps> = ({ isOpen, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-modal-title"
    >
      {/* Modal Container — Stop propagation so clicking inside does not close */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white border-3 sm:border-4 border-black rounded-3xl w-full max-w-3xl overflow-hidden shadow-[8px_8px_0px_#000000] sm:shadow-[14px_14px_0px_#000000] text-black relative my-auto max-h-[94dvh] flex flex-col transition-all"
      >
        {/* Cartoon Header */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 p-4 sm:p-5 border-b-3 sm:border-b-4 border-black flex items-center justify-between relative overflow-hidden flex-shrink-0 text-white">
          {/* Halftone texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="p-2 sm:p-2.5 rounded-2xl bg-black border-2 border-black shadow-[2px_2px_0px_#000000] text-yellow-400 flex-shrink-0">
              <FileCheck2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            
            <div>
              <div className="inline-flex items-center gap-1 bg-yellow-400 text-black text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider shadow-[1px_1px_0px_#000000] mb-0.5">
                <Award className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                <span>100% CERTIFIED ANALYSIS</span>
              </div>
              <h2 id="lab-modal-title" className="font-black text-xl sm:text-2xl lg:text-3xl italic font-heading tracking-wide uppercase leading-none drop-shadow">
                OFFICIAL LAB TEST REPORT
              </h2>
              <p className="text-[10px] sm:text-xs font-bold text-blue-100 mt-0.5">
                Opal Research & Analytical Services • ISO 9001:2015 Certified
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            type="button"
            aria-label="Close lab test report modal"
            className="p-1.5 sm:p-2 rounded-xl bg-black text-white hover:bg-yellow-400 hover:text-black border-2 border-black shadow-[2px_2px_0px_#000000] transition-colors relative z-10 active:scale-95 cursor-pointer flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Scrollable Report Viewer Body */}
        <div className="p-3 sm:p-5 space-y-4 bg-[#f8fafc] overflow-y-auto flex-grow">
          
          {/* Certificate Image Frame */}
          <div className="rounded-2xl overflow-hidden border-2 sm:border-3 border-black shadow-[4px_4px_0px_#000000] bg-white p-1 sm:p-2 relative flex flex-col items-center">
            <img 
              src="/assets/lab_test_report.jpg" 
              alt="ROF Nutrition Official Certified Lab Test Report from Opal Research & Analytical Services" 
              className="w-full h-auto max-h-[62dvh] object-contain rounded-xl"
              loading="eager"
            />
          </div>

          {/* Verification Badge Callout */}
          <div className="p-3 rounded-2xl bg-yellow-300 border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-black flex-shrink-0" />
            <div className="text-[10px] sm:text-xs font-black text-black leading-tight">
              <span>AUTHENTIC THIRD-PARTY LAB VERIFIED</span>
              <span className="block font-bold text-gray-800 text-[9px] mt-0.5">
                Tested for exact nutritional values, active ingredients (L-Citrulline, Beta-Alanine, Caffeine), and zero adulteration.
              </span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="bg-white p-3.5 sm:p-4 border-t-3 sm:border-t-4 border-black flex flex-col sm:flex-row items-center justify-between gap-2.5 flex-shrink-0">
          <div className="text-[10px] sm:text-xs font-black text-gray-700 text-center sm:text-left">
            <span>Report No: <strong>ORAS/CT/452026159</strong></span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href="/assets/lab_test_report.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-black font-black text-xs uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000000] active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>OPEN FULL IMAGE</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="/assets/lab_test_report.jpg"
              download="ROF_Nutrition_Lab_Test_Report.jpg"
              className="w-full sm:w-auto px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000000] active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>DOWNLOAD</span>
              <Download className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
