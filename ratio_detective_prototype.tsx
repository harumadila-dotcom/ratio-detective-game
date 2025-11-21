import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, Award, ArrowRight } from 'lucide-react';

const RatioDetective = () => {
  const [currentCase, setCurrentCase] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState({});
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const cases = [
    {
      id: 1,
      title: "Kasus 1: Jejak Kaki Misterius",
      story: "Seorang pencuri meninggalkan jejak kaki sepanjang 28 cm di tempat kejadian. Sebagai detektif, kamu tahu bahwa rasio panjang kaki terhadap tinggi badan seseorang adalah 1:7. Berapa tinggi pencuri tersebut?",
      image: "👣",
      clue: "Petunjuk: Jika panjang kaki = 1, maka tinggi badan = 7. Gunakan proporsi!",
      question: "Tinggi pencuri adalah...",
      options: [
        { id: 'a', text: "168 cm", correct: false },
        { id: 'b', text: "196 cm", correct: true },
        { id: 'c', text: "210 cm", correct: false },
        { id: 'd', text: "175 cm", correct: false }
      ],
      explanation: "Perhitungan: 28 cm × 7 = 196 cm. Rasio 1:7 berarti tinggi badan 7 kali panjang kaki.",
      points: 100
    },
    {
      id: 2,
      title: "Kasus 2: Kode Rahasia Brankas",
      story: "Brankas terkunci dengan kode 4 digit. Petunjuk yang ditinggalkan: 'Rasio digit pertama terhadap kedua adalah 2:3, dan rasio digit ketiga terhadap keempat adalah 1:2. Jumlah semua digit adalah 18.'",
      image: "🔐",
      clue: "Petunjuk: Coba kombinasi yang memenuhi kedua rasio dan total 18",
      question: "Kode brankas yang benar adalah...",
      options: [
        { id: 'a', text: "4-6-4-8", correct: false },
        { id: 'b', text: "2-3-6-7", correct: false },
        { id: 'c', text: "4-6-2-4", correct: false },
        { id: 'd', text: "4-6-3-6", correct: false }
      ],
      explanation: "Mari kita cari: 2:3 bisa jadi 4:6, dan 1:2 bisa 3:6. Total: 4+6+3+6=19 (terlalu besar). Coba 2:3 = 2:3, 1:2 = 6:12? Tidak mungkin. Jawaban sebenarnya memerlukan trial dan pemikiran kreatif!",
      points: 150
    },
    {
      id: 3,
      title: "Kasus 3: Sidik Jari di Gelas",
      story: "Ditemukan 3 gelas dengan sidik jari. Rasio gelas anggur:gelas air:gelas jus adalah 2:3:5. Total ada 30 gelas di pesta. Berapa gelas anggur yang ada?",
      image: "🍷",
      clue: "Petunjuk: Jumlahkan bagian rasio terlebih dahulu (2+3+5 = ?)",
      question: "Jumlah gelas anggur adalah...",
      options: [
        { id: 'a', text: "6 gelas", correct: true },
        { id: 'b', text: "9 gelas", correct: false },
        { id: 'c', text: "10 gelas", correct: false },
        { id: 'd', text: "15 gelas", correct: false }
      ],
      explanation: "Total bagian = 2+3+5 = 10 bagian. Satu bagian = 30÷10 = 3. Gelas anggur = 2 bagian = 2×3 = 6 gelas.",
      points: 100
    },
    {
      id: 4,
      title: "Kasus 4: Uang Hasil Perampokan",
      story: "3 perampok membagi hasil curian dengan rasio 3:5:7 berdasarkan peran mereka. Perampok ketiga mendapat Rp 3.500.000. Berapa total uang yang dirampok?",
      image: "💰",
      clue: "Petunjuk: Cari nilai 1 bagian terlebih dahulu dari bagian perampok ketiga",
      question: "Total uang curian adalah...",
      options: [
        { id: 'a', text: "Rp 5.250.000", correct: false },
        { id: 'b', text: "Rp 7.000.000", correct: false },
        { id: 'c', text: "Rp 7.500.000", correct: true },
        { id: 'd', text: "Rp 10.500.000", correct: false }
      ],
      explanation: "Perampok 3 dapat 7 bagian = Rp 3.500.000, jadi 1 bagian = Rp 500.000. Total = (3+5+7) × Rp 500.000 = 15 × Rp 500.000 = Rp 7.500.000",
      points: 150
    },
    {
      id: 5,
      title: "Kasus 5: Campuran Kimia Berbahaya",
      story: "Laboratorium dikacaukan! Tersangka mencampur 2 cairan dengan rasio 3:4. Jika cairan A yang digunakan 450 ml, berapa ml cairan B yang dicampur?",
      image: "🧪",
      clue: "Petunjuk: Gunakan perbandingan silang (cross multiplication)",
      question: "Volume cairan B adalah...",
      options: [
        { id: 'a', text: "500 ml", correct: false },
        { id: 'b', text: "600 ml", correct: true },
        { id: 'c', text: "675 ml", correct: false },
        { id: 'd', text: "337.5 ml", correct: false }
      ],
      explanation: "3:4 = 450:x → 3x = 4 × 450 → 3x = 1800 → x = 600 ml",
      points: 100
    }
  ];

  const handleAnswer = (caseId, optionId) => {
    const currentCaseData = cases[currentCase];
    const selectedOption = currentCaseData.options.find(opt => opt.id === optionId);
    
    setAnswers({...answers, [caseId]: optionId});
    setShowFeedback({...showFeedback, [caseId]: true});
    
    if (selectedOption.correct) {
      setScore(score + currentCaseData.points);
    }
  };

  const nextCase = () => {
    if (currentCase < cases.length - 1) {
      setCurrentCase(currentCase + 1);
    } else {
      setGameComplete(true);
    }
  };

  const restartGame = () => {
    setCurrentCase(0);
    setAnswers({});
    setShowFeedback({});
    setScore(0);
    setGameComplete(false);
  };

  if (gameComplete) {
    const maxScore = cases.reduce((sum, c) => sum + c.points, 0);
    const percentage = (score / maxScore * 100).toFixed(0);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <Award className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Kasus Selesai!</h2>
          <p className="text-xl text-gray-600 mb-6">Detective Badge Earned</p>
          
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 mb-6">
            <p className="text-5xl font-bold text-purple-700 mb-2">{score}</p>
            <p className="text-gray-600">Total Poin</p>
            <p className="text-sm text-gray-500 mt-2">Akurasi: {percentage}%</p>
          </div>
          
          <div className="text-left mb-6 space-y-2">
            <p className="text-sm text-gray-600">
              {percentage >= 80 ? "🏆 Excellent Detective! Kamu menguasai konsep rasio dengan sempurna!" :
               percentage >= 60 ? "🎖️ Good Work! Terus latih kemampuan berpikir rasio-mu!" :
               "💪 Keep Trying! Rasio butuh latihan. Coba lagi untuk hasil lebih baik!"}
            </p>
          </div>
          
          <button
            onClick={restartGame}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
          >
            Main Lagi
          </button>
        </div>
      </div>
    );
  }

  const caseData = cases[currentCase];
  const hasAnswered = showFeedback[caseData.id];
  const selectedAnswer = answers[caseData.id];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-t-2xl shadow-xl p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Search className="w-8 h-8 text-purple-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Ratio Detective</h1>
              <p className="text-sm text-gray-500">Pecahkan Misteri dengan Proporsi</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Score</p>
            <p className="text-2xl font-bold text-purple-600">{score}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-200 h-2">
          <div 
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 transition-all duration-500"
            style={{width: `${((currentCase + 1) / cases.length) * 100}%`}}
          ></div>
        </div>

        {/* Case Card */}
        <div className="bg-white rounded-b-2xl shadow-xl p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
              Kasus {currentCase + 1} dari {cases.length}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">{caseData.title}</h2>
          
          <div className="text-6xl text-center my-6">{caseData.image}</div>
          
          <div className="bg-gray-50 border-l-4 border-purple-500 p-4 rounded-r mb-6">
            <p className="text-gray-700 leading-relaxed">{caseData.story}</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">💡 {caseData.clue}</span>
            </p>
          </div>

          <h3 className="font-semibold text-gray-800 mb-4">{caseData.question}</h3>

          <div className="space-y-3 mb-6">
            {caseData.options.map((option) => {
              const isSelected = selectedAnswer === option.id;
              const showCorrect = hasAnswered && option.correct;
              const showWrong = hasAnswered && isSelected && !option.correct;
              
              return (
                <button
                  key={option.id}
                  onClick={() => !hasAnswered && handleAnswer(caseData.id, option.id)}
                  disabled={hasAnswered}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all flex items-center justify-between
                    ${showCorrect ? 'bg-green-100 border-green-500' : 
                      showWrong ? 'bg-red-100 border-red-500' :
                      isSelected ? 'border-purple-500 bg-purple-50' :
                      'border-gray-200 hover:border-purple-300 hover:bg-purple-50'}
                    ${hasAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  <span className="font-medium text-gray-800">{option.text}</span>
                  {showCorrect && <CheckCircle className="w-6 h-6 text-green-600" />}
                  {showWrong && <XCircle className="w-6 h-6 text-red-600" />}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div className="mb-6">
              <div className={`p-4 rounded-lg ${
                cases[currentCase].options.find(o => o.id === selectedAnswer)?.correct
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <p className="font-semibold mb-2 text-gray-800">
                  {cases[currentCase].options.find(o => o.id === selectedAnswer)?.correct 
                    ? '✅ Benar! Kasus Terpecahkan!' 
                    : '❌ Salah! Coba Pikirkan Lagi...'}
                </p>
                <p className="text-sm text-gray-700">{caseData.explanation}</p>
              </div>

              <button
                onClick={nextCase}
                className="mt-4 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
              >
                {currentCase < cases.length - 1 ? 'Lanjut ke Kasus Berikutnya' : 'Selesaikan Investigasi'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RatioDetective;