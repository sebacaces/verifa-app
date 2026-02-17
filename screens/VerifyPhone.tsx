import React, { useState } from 'react';
import { auth } from '../firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';


interface VerifyPhoneProps {
    onBack: () => void;
    onVerify: () => void;
}

const VerifyPhone: React.FC<VerifyPhoneProps> = ({ onBack, onVerify }) => {

    const [code, setCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [step, setStep] = useState<'phone' | 'code'>('phone');
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const handleSendCode = async () => {
        try {
            const recaptcha = new RecaptchaVerifier(auth, 'recaptcha-container', {
                size: 'invisible'
            });

            const result = await signInWithPhoneNumber(auth, phoneNumber, recaptcha);
            setConfirmationResult(result);
            setStep('code');
        } catch (error) {
            console.error("Error sending code:", error);
        }
    };


    const handleVerifyCode = async () => {
        try {
            if (!confirmationResult) return;

            await confirmationResult.confirm(code);
            onVerify();
        } catch (error) {
            console.error("Error verifying code:", error);
        }
    };


    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#101622]">
            {/* Header */}
            <div className="flex items-center p-4 pb-2 justify-between">
                <button onClick={onBack} className="text-slate-400 flex size-12 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
            </div>

            <div className="flex-1 px-6 pt-4">
                <h1 className="text-2xl font-bold text-white mb-2">
                    {step === 'phone' ? 'Verify your Phone' : 'Enter Verification Code'}
                </h1>
                <p className="text-slate-400 text-sm mb-8">
                    {step === 'phone'
                        ? 'We need to verify your phone number to secure your account.'
                        : `We sent a code to ${phoneNumber}. Enter it below.`}
                </p>

                {step === 'phone' ? (
                    <div className="space-y-4">
                        <input
                            className="form-input w-full bg-[#192233] border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-primary outline-none"
                            placeholder="+1 234 567 890"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                        <button
                            onClick={handleSendCode}
                            className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all"
                        >
                            Send Code
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <input
                            className="form-input w-full bg-[#192233] border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-primary outline-none text-center text-2xl tracking-widest"
                            placeholder="000000"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                        />
                        <button
                            onClick={handleVerifyCode}
                            className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all"
                        >
                            Verify & Continue
                        </button>
                        <button
                            onClick={() => setStep('phone')}
                            className="w-full text-slate-400 py-2 text-sm"
                        >
                            Change Phone Number
                        </button>
                    </div>
                )}
            </div>
            <div id="recaptcha-container"></div>

        </div>
    );
};

export default VerifyPhone;
