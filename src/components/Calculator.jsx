import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Delete, History, X, Trash2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet.jsx';
import { toast } from 'sonner@2.0.3';

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const [resultPulse, setResultPulse] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const backspace = () => {
    if (!waitingForOperand) {
      const newDisplay = display.slice(0, -1);
      setDisplay(newDisplay === '' ? '0' : newDisplay);
    }
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  const percentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
      setExpression(`${display} ${nextOperation}`);
    } else if (operation && operation !== '=') {
      const previousValueFloat = parseFloat(previousValue);
      let result = 0;

      switch (operation) {
        case '+':
          result = previousValueFloat + inputValue;
          break;
        case '-':
          result = previousValueFloat - inputValue;
          break;
        case '×':
          result = previousValueFloat * inputValue;
          break;
        case '÷':
          if (inputValue === 0) {
            setDisplay('Error');
            setExpression('');
            setPreviousValue(null);
            setOperation(null);
            setWaitingForOperand(false);
            return;
          }
          result = previousValueFloat / inputValue;
          break;
        default:
          return;
      }

      const rounded = Number(result.toPrecision(12));

      if (nextOperation === '=') {
        const calculation = `${previousValue} ${operation} ${display} = ${rounded}`;
        setHistory(prev => [...prev, calculation]);
        setExpression('');
        triggerResultPulse();
      } else {
        setExpression(`${rounded} ${nextOperation}`);
      }

      setDisplay(String(rounded));
      setPreviousValue(String(rounded));
    }

    setWaitingForOperand(true);

    if (nextOperation === '=') {
      setOperation(null);
      setPreviousValue(null);
    } else {
      setOperation(nextOperation);
    }
  };

  const triggerResultPulse = () => {
    setResultPulse(true);
    setTimeout(() => setResultPulse(false), 400);
  };



  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05, y: -2 },
    tap: { scale: 0.97 }
  };

  const Button = ({
    value,
    onClick,
    variant = 'number',
    span = false,
    className = ''
  }) => {
    const variants = {
      number: {
        bg: 'bg-[#1a1a1a]/80',
        border: 'border-[#333]/60',
        hover: 'hover:bg-[#222]/90 hover:border-[#444] hover:shadow-[0_0_15px_rgba(255,212,0,0.15)]',
        text: 'text-gray-100',
        glow: ''
      },
      operator: {
        bg: 'bg-[#1a1a1a]/80',
        border: 'border-[#FFD400]/30',
        hover: 'hover:bg-[#FFD400]/10 hover:border-[#FFD400]/60 hover:shadow-[0_0_20px_rgba(255,212,0,0.3)]',
        text: 'text-[#FFD400]',
        glow: 'shadow-[0_0_10px_rgba(255,212,0,0.2)]'
      },
      special: {
        bg: 'bg-[#1a1a1a]/80',
        border: 'border-[#888]/40',
        hover: 'hover:bg-[#2a2a2a]/90 hover:border-[#999] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]',
        text: 'text-gray-300',
        glow: ''
      },
      memory: {
        bg: 'bg-[#FFD400]/5',
        border: 'border-[#FFD400]/20',
        hover: 'hover:bg-[#FFD400]/10 hover:border-[#FFD400]/40 hover:shadow-[0_0_15px_rgba(255,212,0,0.2)]',
        text: 'text-[#FFD400]/80',
        glow: ''
      },
      equals: {
        bg: 'bg-gradient-to-br from-[#FFD400] to-[#FFC700]',
        border: 'border-[#FFD400]',
        hover: 'hover:shadow-[0_0_30px_rgba(255,212,0,0.6),0_0_60px_rgba(255,212,0,0.3)]',
        text: 'text-black',
        glow: 'shadow-[0_0_25px_rgba(255,212,0,0.4)]'
      }
    };

    const style = variants[variant];

    return (
      <motion.button
        variants={buttonVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        onClick={onClick}
        className={`
          relative overflow-hidden rounded-2xl p-4 transition-all duration-150
          ${style.bg} backdrop-blur-xl border ${style.border}
          ${style.hover} ${style.text} ${style.glow}
          ${span ? 'col-span-2' : ''}
          ${variant === 'equals' ? 'row-span-2' : ''}
          ${className}
        `}
      >
        <div className="relative z-10 text-lg">{value}</div>
        {variant === 'number' && (
          <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-40" />
        )}
        {variant === 'equals' && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        )}
      </motion.button>
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.9, 0.3, 1] }}
        className="w-full max-w-[420px] mx-auto"
      >
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-black/90 via-[#0a0a0a]/90 to-black/90 rounded-[32px] p-8 shadow-[0_20px_80px_0_rgba(0,0,0,0.8)] border border-[#222]">
          {/* Neon outer glow */}
          <div className="absolute -inset-[3px] bg-gradient-to-br from-[#FFD400]/20 via-[#FFD400]/5 to-transparent rounded-[35px] blur-xl opacity-60 -z-10" />

          {/* History Button */}
          <Sheet open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
            <SheetTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -top-5 -right-5 z-20 bg-gradient-to-br from-[#FFD400] to-[#FFC700] p-4 rounded-full border-2 border-[#FFD400]/50 shadow-[0_0_30px_rgba(255,212,0,0.6),0_0_60px_rgba(255,212,0,0.3)] hover:shadow-[0_0_40px_rgba(255,212,0,0.8),0_0_80px_rgba(255,212,0,0.4)] transition-all duration-300"
              >
                <History className="w-5 h-5 text-black" />
                {history.length > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-black text-[#FFD400] text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#FFD400]"
                  >
                    {history.length}
                  </motion.div>
                )}
              </motion.button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="bg-gradient-to-t from-black/98 via-[#0a0a0a]/98 to-black/98 backdrop-blur-2xl border-t-2 border-[#FFD400]/40 max-h-[80vh]"
            >
              <SheetHeader>
                <div className="flex items-center justify-between mb-6">
                  <SheetTitle className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFD400] to-[#FFC700] drop-shadow-[0_0_20px_rgba(255,212,0,0.5)]">
                    Calculation History
                  </SheetTitle>
                  {history.length > 0 && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setHistory([]);
                        toast.success('History cleared');
                      }}
                      className="flex items-center gap-2 bg-[#FFD400]/10 hover:bg-[#FFD400]/20 text-[#FFD400] px-4 py-2 rounded-xl border border-[#FFD400]/30 hover:border-[#FFD400]/60 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear All
                    </motion.button>
                  )}
                </div>
              </SheetHeader>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {history.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-16"
                  >
                    <div className="bg-[#FFD400]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#FFD400]/30 shadow-[0_0_20px_rgba(255,212,0,0.2)]">
                      <History className="w-10 h-10 text-[#FFD400]/60" />
                    </div>
                    <p className="text-gray-400 text-lg">No calculations yet</p>
                    <p className="text-gray-600 text-sm mt-2">Start calculating to see history</p>
                  </motion.div>
                ) : (
                  [...history].reverse().map((calc, index) => (
                    <motion.div
                      key={history.length - index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="group relative bg-[#1a1a1a]/60 backdrop-blur-sm rounded-2xl p-5 border border-[#333] hover:border-[#FFD400]/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,212,0,0.15)]"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD400]/0 to-[#FFD400]/0 group-hover:from-[#FFD400]/5 group-hover:to-[#FFD400]/5 rounded-2xl transition-all duration-300" />

                      <div className="relative flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs px-2 py-1 bg-[#FFD400]/20 text-[#FFD400] rounded-md border border-[#FFD400]/40">
                              #{history.length - index}
                            </span>
                            <span className="text-xs text-gray-600">
                              {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <div className="text-gray-200 text-lg tracking-wide font-mono">
                            {calc}
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            setHistory(prev => prev.filter((_, i) => i !== (history.length - 1 - index)));
                            toast.success('Calculation removed');
                          }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-[#FFD400]/10 rounded-lg"
                        >
                          <X className="w-4 h-4 text-[#FFD400]" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </SheetContent>
          </Sheet>

          <div className="relative space-y-6">
            {/* Display */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl bg-black/60 backdrop-blur-sm p-6 border border-[#222] shadow-[inset_0_2px_20px_rgba(0,0,0,0.8)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD400]/5 via-transparent to-transparent opacity-50" />

              <div className="relative">
                {/* Expression line */}
                <AnimatePresence mode="wait">
                  {expression && (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="text-base text-gray-500 mb-3 tracking-wide font-mono text-right overflow-hidden"
                    >
                      {expression}
                    </motion.div>

                  )}
                </AnimatePresence>

                {/* Main display */}
                <div className="flex items-center justify-end">
                  <motion.div
                    key={display}
                    initial={{ opacity: 0.7, scale: 0.98 }}
                    animate={{
                      opacity: 1,
                      scale: resultPulse ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.15 }}
                    className="flex-1 text-right text-5xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-100 min-h-[60px] flex items-center justify-end break-all font-mono"
                    style={{
                      filter: resultPulse
                        ? 'drop-shadow(0 0 30px rgba(255,212,0,0.8)) drop-shadow(0 0 60px rgba(255,212,0,0.4))'
                        : 'drop-shadow(0 0 20px rgba(255,212,0,0.3))',
                      fontVariantNumeric: 'tabular-nums'
                    }}
                  >
                    {display}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Main Buttons Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="grid grid-cols-4 gap-3 pt-2"
            >
              {/* First Row */}
              <Button value="AC" onClick={clear} variant="special" />
              <Button value={<Delete className="w-5 h-5 mx-auto" />} onClick={backspace} variant="special" />
              <Button value="%" onClick={percentage} variant="special" />
              <Button value="÷" onClick={() => performOperation('÷')} variant="operator" />

              {/* Second Row */}
              <Button value="7" onClick={() => inputDigit('7')} variant="number" />
              <Button value="8" onClick={() => inputDigit('8')} variant="number" />
              <Button value="9" onClick={() => inputDigit('9')} variant="number" />
              <Button value="×" onClick={() => performOperation('×')} variant="operator" />

              {/* Third Row */}
              <Button value="4" onClick={() => inputDigit('4')} variant="number" />
              <Button value="5" onClick={() => inputDigit('5')} variant="number" />
              <Button value="6" onClick={() => inputDigit('6')} variant="number" />
              <Button value="−" onClick={() => performOperation('-')} variant="operator" />

              {/* Fourth Row */}
              <Button value="1" onClick={() => inputDigit('1')} variant="number" />
              <Button value="2" onClick={() => inputDigit('2')} variant="number" />
              <Button value="3" onClick={() => inputDigit('3')} variant="number" />
              <Button value="+" onClick={() => performOperation('+')} variant="operator" />

              {/* Fifth Row */}
              <Button value="±" onClick={toggleSign} variant="number" />
              <Button value="0" onClick={() => inputDigit('0')} variant="number" />
              <Button value="." onClick={inputDecimal} variant="number" />
              <Button value="=" onClick={() => performOperation('=')} variant="equals" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #FFD400, #FFC700);
          border-radius: 10px;
          border: 2px solid rgba(0, 0, 0, 0.5);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #FFE44D, #FFD400);
        }
      `}</style>
    </>
  );
}


