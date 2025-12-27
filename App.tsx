
import React, { useState, useEffect, useCallback } from 'react';
import { QUIZ_QUESTIONS } from './constants';
import { QuizResult } from './types';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [screen, setScreen] = useState<'start' | 'quiz' | 'result'>('start');
  const [studentName, setStudentName] = useState('');
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(40 * 60); // 40 minutes in seconds
  const [finalResult, setFinalResult] = useState<QuizResult | null>(null);

  const finishQuiz = useCallback((answers: number[]) => {
    const score = answers.reduce((acc, answer, index) => {
      return answer === QUIZ_QUESTIONS[index].correctAnswer ? acc + 1 : acc;
    }, 0);

    const result: QuizResult = {
      score,
      totalQuestions: QUIZ_QUESTIONS.length,
      userAnswers: answers,
      studentName,
      timeTaken: (40 * 60) - timeLeft,
    };

    setFinalResult(result);
    setScreen('result');
  }, [studentName, timeLeft]);

  useEffect(() => {
    // Use ReturnType<typeof setInterval> instead of NodeJS.Timeout to be environment-agnostic in frontend apps.
    let timer: ReturnType<typeof setInterval> | undefined;
    if (screen === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timer) clearInterval(timer);
            finishQuiz(userAnswers);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [screen, timeLeft, userAnswers, finishQuiz]);

  const handleStart = (name: string) => {
    setStudentName(name);
    setScreen('quiz');
  };

  const handleFinish = (answers: number[]) => {
    setUserAnswers(answers);
    finishQuiz(answers);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900" dir="rtl">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {screen === 'start' && <StartScreen onStart={handleStart} />}
        {screen === 'quiz' && (
          <QuizScreen 
            questions={QUIZ_QUESTIONS} 
            onFinish={handleFinish} 
            timeLeft={timeLeft}
            studentName={studentName}
          />
        )}
        {screen === 'result' && finalResult && (
          <ResultScreen result={finalResult} onRestart={() => window.location.reload()} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
