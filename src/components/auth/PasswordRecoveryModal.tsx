import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Mail, 
  KeyRound, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  AlertCircle,
  Copy,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface PasswordRecoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (email: string) => void;
  initialEmail?: string;
}

export const PasswordRecoveryModal: React.FC<PasswordRecoveryModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin,
  initialEmail = ''
}) => {
  const { requestPasswordReset, verifyResetCode, resetPasswordWithCode } = useAuth();

  const [step, setStep] = useState<'email' | 'code' | 'new_password' | 'success'>('email');
  const [email, setEmail] = useState<string>(initialEmail || 'marcos.benitez@thehealthyclub.com.ar');
  const [code, setCode] = useState<string>('');
  const [sentCode, setSentCode] = useState<string>('749201');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  if (!isOpen) return null;

  // Step 1: Submit Email
  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    const res = await requestPasswordReset(email);
    setIsLoading(false);

    if (res.success) {
      if (res.code) setSentCode(res.code);
      setStep('code');
    } else {
      setErrorMessage(res.message);
    }
  };

  // Step 2: Submit Code
  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    const res = await verifyResetCode(email, code);
    setIsLoading(false);

    if (res.success) {
      setStep('new_password');
    } else {
      setErrorMessage(res.message);
    }
  };

  // Step 3: Set New Password
  const handleSetNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (newPassword.length < 6) {
      setErrorMessage('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden. Verifícalas.');
      return;
    }

    setIsLoading(true);
    const res = await resetPasswordWithCode(email, code, newPassword);
    setIsLoading(false);

    if (res.success) {
      setStep('success');
    } else {
      setErrorMessage(res.message);
    }
  };

  const handleCopyDemoCode = () => {
    setCode(sentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white border border-stone-200 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-stone-900">Recuperación de Contraseña</h3>
              <p className="text-[11px] text-stone-500 font-medium">Plataforma Logística The Healthy Club</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-stone-200/60 text-stone-400 hover:text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {/* Stepper Progress */}
          <div className="flex items-center justify-between mb-6 px-1">
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center transition-colors ${
                  step === 'email'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                1
              </div>
              <span className="text-[11px] font-bold text-stone-700">Correo</span>
            </div>
            <div className="h-0.5 flex-1 mx-2 bg-stone-200">
              <div
                className={`h-full bg-emerald-600 transition-all duration-300 ${
                  step === 'email' ? 'w-0' : step === 'code' ? 'w-1/2' : 'w-full'
                }`}
              />
            </div>
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center transition-colors ${
                  step === 'code'
                    ? 'bg-emerald-600 text-white'
                    : step === 'new_password' || step === 'success'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                2
              </div>
              <span className="text-[11px] font-bold text-stone-700">Código</span>
            </div>
            <div className="h-0.5 flex-1 mx-2 bg-stone-200">
              <div
                className={`h-full bg-emerald-600 transition-all duration-300 ${
                  step === 'new_password' || step === 'success' ? 'w-full' : 'w-0'
                }`}
              />
            </div>
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center transition-colors ${
                  step === 'new_password'
                    ? 'bg-emerald-600 text-white'
                    : step === 'success'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                3
              </div>
              <span className="text-[11px] font-bold text-stone-700">Nueva Clave</span>
            </div>
          </div>

          {/* Error message */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-rose-700 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: EMAIL REQUEST */}
          {step === 'email' && (
            <form onSubmit={handleRequestCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Correo Electrónico Registrado
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@thehealthyclub.com.ar"
                    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium text-stone-900 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                  />
                </div>
                <p className="text-[11px] text-stone-500 mt-1.5">
                  Te enviaremos un código de seguridad de 6 dígitos para verificar tu identidad operativa.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-stone-600 text-xs font-bold hover:bg-stone-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <span>Enviar Código</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: VERIFY CODE */}
          {step === 'code' && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              {/* Simulated Mail Banner */}
              <div className="p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200 text-emerald-950 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase text-emerald-800 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    Bandeja de Entrada Simulada
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                    Código: <strong>{sentCode}</strong>
                  </span>
                </div>
                <p className="text-xs text-stone-700">
                  Enviamos el código a <strong>{email}</strong>. Puedes escribirlo o hacer clic en auto-completar:
                </p>
                <button
                  type="button"
                  onClick={handleCopyDemoCode}
                  className="w-full py-1.5 px-2.5 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{copiedCode ? '¡Código Pegado!' : 'Auto-completar código (749201)'}</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Ingresa el código de 6 dígitos
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="749201"
                  className="w-full tracking-widest text-center text-lg font-black py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('email')}
                  className="flex items-center gap-1 text-xs font-bold text-stone-500 hover:text-stone-800"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Cambiar correo</span>
                </button>
                <button
                  type="submit"
                  disabled={isLoading || code.length < 4}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <span>Verificar Código</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: SET NEW PASSWORD */}
          {step === 'new_password' && (
            <form onSubmit={handleSetNewPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Nueva Contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium text-stone-900 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Confirmar Nueva Contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repite la contraseña"
                    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium text-stone-900 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="chk-show-pass"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                />
                <label htmlFor="chk-show-pass" className="text-xs text-stone-600 cursor-pointer select-none">
                  Mostrar contraseñas
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="submit"
                  disabled={isLoading || !newPassword || !confirmPassword}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <span>Guardar Nueva Contraseña</span>
                      <ShieldCheck className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: SUCCESS */}
          {step === 'success' && (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-base font-black text-stone-900">¡Contraseña Actualizada!</h4>
                <p className="text-xs text-stone-600 mt-1 max-w-xs mx-auto">
                  Tu clave ha sido reestablecida con éxito. Ya puedes ingresar al sistema con tus nuevas credenciales.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSuccessLogin(email);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <span>Ir al Inicio de Sesión</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
