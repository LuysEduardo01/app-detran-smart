"use client";

import { useState } from "react";
import { ChevronRight, Trophy, Target, TrendingUp, Award, BookOpen, Users } from "lucide-react";

type Screen = "home" | "quiz" | "results" | "profile";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  image?: string;
}

interface QuizResult {
  score: number;
  total: number;
  correctAnswers: number;
  date: string;
}

const estados = [
  { sigla: "SP", nome: "São Paulo" },
  { sigla: "RJ", nome: "Rio de Janeiro" },
  { sigla: "MG", nome: "Minas Gerais" },
  { sigla: "RS", nome: "Rio Grande do Sul" },
  { sigla: "BA", nome: "Bahia" },
  { sigla: "PR", nome: "Paraná" },
];

const questoesSimulado: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual o significado desta placa de trânsito?",
    options: ["Proibido estacionar", "Proibido parar e estacionar", "Estacionamento regulamentado", "Área de carga e descarga"],
    correctAnswer: 1,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    question: "Em uma via com velocidade máxima de 60 km/h, qual a velocidade mínima permitida?",
    options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "O que indica uma placa triangular vermelha com borda preta?",
    options: ["Regulamentação", "Advertência", "Indicação", "Serviços auxiliares"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "Qual a distância mínima para ultrapassagem em rodovias?",
    options: ["50 metros", "100 metros", "150 metros", "200 metros"],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "O que significa uma linha contínua amarela no meio da pista?",
    options: ["Pode ultrapassar", "Proibido ultrapassar", "Estacionamento permitido", "Faixa de pedestres"],
    correctAnswer: 1,
  },
];

export default function DetranSmart() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedEstado, setSelectedEstado] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([
    { score: 85, total: 100, correctAnswers: 17, date: "2024-01-15" },
    { score: 92, total: 100, correctAnswers: 18, date: "2024-01-10" },
    { score: 78, total: 100, correctAnswers: 15, date: "2024-01-05" },
  ]);

  const startQuiz = (estado: string) => {
    setSelectedEstado(estado);
    setCurrentScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < questoesSimulado.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      // Finalizar quiz
      const correctCount = newAnswers.filter(
        (answer, index) => answer === questoesSimulado[index].correctAnswer
      ).length;
      const score = Math.round((correctCount / questoesSimulado.length) * 100);
      
      const newResult: QuizResult = {
        score,
        total: 100,
        correctAnswers: correctCount,
        date: new Date().toISOString().split("T")[0],
      };
      
      setQuizResults([newResult, ...quizResults]);
      setCurrentScreen("results");
    }
  };

  const handleConfirmAnswer = () => {
    setShowFeedback(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#0D0D0D]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#00FF8C] rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-[#0D0D0D]" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold">DetranSmart</h1>
            </div>
            <nav className="flex gap-2 sm:gap-4">
              <button
                onClick={() => setCurrentScreen("home")}
                className={`px-3 sm:px-4 py-2 rounded-lg transition-all text-sm sm:text-base ${
                  currentScreen === "home"
                    ? "bg-[#00FF8C] text-[#0D0D0D] font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Início
              </button>
              <button
                onClick={() => setCurrentScreen("profile")}
                className={`px-3 sm:px-4 py-2 rounded-lg transition-all text-sm sm:text-base ${
                  currentScreen === "profile"
                    ? "bg-[#00FF8C] text-[#0D0D0D] font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Perfil
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Home Screen */}
      {currentScreen === "home" && (
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-12">
          {/* Hero Section */}
          <div className="text-center mb-8 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Prepare-se para o Detran
            </h2>
            <p className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Simulados inteligentes com questões reais e análise de desempenho
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800 hover:border-[#00FF8C]/30 transition-all">
              <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mb-2 sm:mb-3" />
              <h3 className="text-2xl sm:text-3xl font-bold mb-1">1.247</h3>
              <p className="text-sm sm:text-base text-gray-400">Simulados realizados</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800 hover:border-[#00FF8C]/30 transition-all">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mb-2 sm:mb-3" />
              <h3 className="text-2xl sm:text-3xl font-bold mb-1">87%</h3>
              <p className="text-sm sm:text-base text-gray-400">Taxa de aprovação</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800 hover:border-[#00FF8C]/30 transition-all">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mb-2 sm:mb-3" />
              <h3 className="text-2xl sm:text-3xl font-bold mb-1">15.3k</h3>
              <p className="text-sm sm:text-base text-gray-400">Usuários ativos</p>
            </div>
          </div>

          {/* Estado Selection */}
          <div className="mb-8 sm:mb-12">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C]" />
              Selecione seu estado
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {estados.map((estado) => (
                <button
                  key={estado.sigla}
                  onClick={() => startQuiz(estado.sigla)}
                  className="group bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800 hover:border-[#00FF8C] transition-all hover:scale-105 text-left"
                >
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-3xl sm:text-4xl font-bold text-[#00FF8C]">{estado.sigla}</span>
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 group-hover:text-[#00FF8C] transition-colors" />
                  </div>
                  <p className="text-base sm:text-lg text-gray-300">{estado.nome}</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-2">20 questões • 30 minutos</p>
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <Award className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mb-2 sm:mb-3" />
              <h4 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Gamificação</h4>
              <p className="text-sm sm:text-base text-gray-400">Ganhe badges e conquistas ao completar simulados</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <Target className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mb-2 sm:mb-3" />
              <h4 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Análise Detalhada</h4>
              <p className="text-sm sm:text-base text-gray-400">Veja seu desempenho e áreas para melhorar</p>
            </div>
          </div>
        </main>
      )}

      {/* Quiz Screen */}
      {currentScreen === "quiz" && (
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-12 max-w-4xl">
          {/* Progress Bar */}
          <div className="mb-6 sm:mb-8">
            <div className="flex justify-between items-center mb-2 sm:mb-3">
              <span className="text-sm sm:text-base text-gray-400">
                Questão {currentQuestion + 1} de {questoesSimulado.length}
              </span>
              <span className="text-sm sm:text-base text-[#00FF8C] font-semibold">
                {Math.round(((currentQuestion + 1) / questoesSimulado.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-2 sm:h-3 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#00FF8C] to-[#00CC70] transition-all duration-500 rounded-full"
                style={{ width: `${((currentQuestion + 1) / questoesSimulado.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-800 mb-6 sm:mb-8">
            {questoesSimulado[currentQuestion].image && (
              <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden">
                <img
                  src={questoesSimulado[currentQuestion].image}
                  alt="Placa de trânsito"
                  className="w-full h-48 sm:h-64 object-cover"
                />
              </div>
            )}
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              {questoesSimulado[currentQuestion].question}
            </h3>

            {/* Options */}
            <div className="space-y-3 sm:space-y-4">
              {questoesSimulado[currentQuestion].options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === questoesSimulado[currentQuestion].correctAnswer;
                const showCorrect = showFeedback && isCorrect;
                const showIncorrect = showFeedback && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showFeedback}
                    className={`w-full p-4 sm:p-5 rounded-xl border-2 text-left transition-all text-sm sm:text-base ${
                      showCorrect
                        ? "border-[#00FF8C] bg-[#00FF8C]/10"
                        : showIncorrect
                        ? "border-red-500 bg-red-500/10"
                        : isSelected
                        ? "border-[#00FF8C] bg-[#00FF8C]/5"
                        : "border-gray-700 hover:border-gray-600"
                    } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer hover:scale-[1.02]"}`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          showCorrect
                            ? "border-[#00FF8C] bg-[#00FF8C]"
                            : showIncorrect
                            ? "border-red-500 bg-red-500"
                            : isSelected
                            ? "border-[#00FF8C] bg-[#00FF8C]"
                            : "border-gray-600"
                        }`}
                      >
                        {(isSelected || showCorrect) && (
                          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-[#0D0D0D] rounded-full" />
                        )}
                      </div>
                      <span className={showCorrect || showIncorrect ? "font-semibold" : ""}>
                        {option}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 sm:gap-4">
            {!showFeedback ? (
              <button
                onClick={handleConfirmAnswer}
                disabled={selectedAnswer === null}
                className={`flex-1 py-3 sm:py-4 rounded-xl font-semibold transition-all text-sm sm:text-base ${
                  selectedAnswer !== null
                    ? "bg-[#00FF8C] text-[#0D0D0D] hover:bg-[#00CC70] hover:scale-105"
                    : "bg-gray-800 text-gray-500 cursor-not-allowed"
                }`}
              >
                Confirmar Resposta
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex-1 bg-[#00FF8C] text-[#0D0D0D] py-3 sm:py-4 rounded-xl font-semibold hover:bg-[#00CC70] transition-all hover:scale-105 text-sm sm:text-base"
              >
                {currentQuestion < questoesSimulado.length - 1 ? "Próxima Questão" : "Ver Resultado"}
              </button>
            )}
          </div>
        </main>
      )}

      {/* Results Screen */}
      {currentScreen === "results" && (
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-12 max-w-4xl">
          <div className="text-center mb-8 sm:mb-12">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#00FF8C] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 animate-pulse">
              <Trophy className="w-10 h-10 sm:w-12 sm:h-12 text-[#0D0D0D]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2 sm:mb-3">Simulado Concluído!</h2>
            <p className="text-base sm:text-xl text-gray-400">Confira seu desempenho</p>
          </div>

          {/* Score Card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-800 mb-6 sm:mb-8">
            <div className="text-center mb-6 sm:mb-8">
              <div className="text-5xl sm:text-7xl font-bold text-[#00FF8C] mb-2 sm:mb-3">
                {quizResults[0].score}%
              </div>
              <p className="text-lg sm:text-xl text-gray-400">
                {quizResults[0].correctAnswers} de {questoesSimulado.length} questões corretas
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-xl">
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mx-auto mb-1 sm:mb-2" />
                <p className="text-xl sm:text-2xl font-bold">{quizResults[0].score}%</p>
                <p className="text-xs sm:text-sm text-gray-400">Aproveitamento</p>
              </div>
              <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-xl">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mx-auto mb-1 sm:mb-2" />
                <p className="text-xl sm:text-2xl font-bold">+7%</p>
                <p className="text-xs sm:text-sm text-gray-400">Melhoria</p>
              </div>
              <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-xl">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-[#00FF8C] mx-auto mb-1 sm:mb-2" />
                <p className="text-xl sm:text-2xl font-bold">3</p>
                <p className="text-xs sm:text-sm text-gray-400">Badges</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <button
              onClick={() => setCurrentScreen("home")}
              className="bg-gradient-to-r from-[#00FF8C] to-[#00CC70] text-[#0D0D0D] py-3 sm:py-4 rounded-xl font-semibold hover:scale-105 transition-all text-sm sm:text-base"
            >
              Novo Simulado
            </button>
            <button
              onClick={() => setCurrentScreen("profile")}
              className="bg-gray-800 text-white py-3 sm:py-4 rounded-xl font-semibold hover:bg-gray-700 transition-all text-sm sm:text-base"
            >
              Ver Histórico
            </button>
          </div>
        </main>
      )}

      {/* Profile Screen */}
      {currentScreen === "profile" && (
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-12 max-w-4xl">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-2 sm:mb-3">Meu Perfil</h2>
            <p className="text-base sm:text-lg text-gray-400">Acompanhe seu progresso e histórico</p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C] mb-1 sm:mb-2" />
              <p className="text-xl sm:text-2xl font-bold">{quizResults.length}</p>
              <p className="text-xs sm:text-sm text-gray-400">Simulados</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <Target className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C] mb-1 sm:mb-2" />
              <p className="text-xl sm:text-2xl font-bold">
                {Math.round(quizResults.reduce((acc, r) => acc + r.score, 0) / quizResults.length)}%
              </p>
              <p className="text-xs sm:text-sm text-gray-400">Média</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C] mb-1 sm:mb-2" />
              <p className="text-xl sm:text-2xl font-bold">{Math.max(...quizResults.map(r => r.score))}%</p>
              <p className="text-xs sm:text-sm text-gray-400">Melhor</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C] mb-1 sm:mb-2" />
              <p className="text-xl sm:text-2xl font-bold">8</p>
              <p className="text-xs sm:text-sm text-gray-400">Badges</p>
            </div>
          </div>

          {/* History */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Histórico de Simulados</h3>
            <div className="space-y-3 sm:space-y-4">
              {quizResults.map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 sm:p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#00FF8C]/10 rounded-full flex items-center justify-center">
                      <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#00FF8C]" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm sm:text-base">Simulado {selectedEstado || "SP"}</p>
                      <p className="text-xs sm:text-sm text-gray-400">
                        {new Date(result.date).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg sm:text-xl font-bold text-[#00FF8C]">{result.score}%</p>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {result.correctAnswers}/{result.total / 5} acertos
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
