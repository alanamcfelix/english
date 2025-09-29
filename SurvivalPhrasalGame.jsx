import React, { useEffect, useState, useRef } from "react";

export default function SurvivalPhrasalGame() {
  const WIDTH = 800;
  const HEIGHT = 480;
  const GRID = 40;

  const [player, setPlayer] = useState({ x: GRID, y: GRID });
  const [obstacles, setObstacles] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const [score, setScore] = useState(0);
  const containerRef = useRef(null);

  const QUESTIONS = [
    { theme: "Phrasal Verb", q: "What does 'give up' mean?", choices: ["to continue", "to stop trying", "to cry", "to exercise"], a: 1 },
    { theme: "Phrasal Verb", q: "Choose the correct completion: 'She ___ off the meeting.'", choices: ["called", "called up", "called off", "called on"], a: 2 },
    { theme: "Simple Past", q: "Choose the correct simple past of 'go':", choices: ["goed", "went", "gone", "going"], a: 1 },
    { theme: "Simple Past", q: "Complete: 'They ___ the movie last night.'", choices: ["watch", "watched", "were watching", "have watched"], a: 1 },
    { theme: "Past Continuous", q: "Choose the correct form: 'I ___ (read) when you called.'", choices: ["read", "was reading", "am reading", "had read"], a: 1 },
    { theme: "Past Continuous", q: "Which sentence is Past Continuous?", choices: ["She was sleeping.", "She slept.", "She sleeps.", "She has slept."], a: 0 },
    { theme: "Indefinite Pronouns", q: "Choose the correct pronoun: '___ called while you were out.'", choices: ["Someone", "Anyone", "No one", "Everyone"], a: 0 },
    { theme: "Indefinite Pronouns", q: "Fill: 'I didn't see ___ at the party.'", choices: ["somebody", "anybody", "nobody", "everybody"], a: 2 },
    { theme: "Quantifiers", q: "Choose the best quantifier: 'There are ___ apples on the table.'", choices: ["much", "many", "little", "a few"], a: 1 },
    { theme: "Quantifiers", q: "Which fits: 'I have ___ money.'", choices: ["a few", "many", "a little", "several"], a: 2 },
  ];

  useEffect(() => {
    const base = [
      { x: GRID * 5, y: GRID * 2 },
      { x: GRID * 8, y: GRID * 3 },
      { x: GRID * 12, y: GRID * 1 },
      { x: GRID * 15, y: GRID * 3 },
      { x: GRID * 18, y: GRID * 2 },
    ];
    setObstacles(base);
  }, []);

  useEffect(() => {
    if (player.x >= WIDTH - GRID * 2) {
      setVictory(true);
    }
  }, [player]);

  useEffect(() => {
    const handler = (e) => {
      if (gameOver || showQuestion || victory) return;
      e.preventDefault();
      let nx = player.x;
      let ny = player.y;
      if (e.key === "ArrowLeft") nx = Math.max(GRID, player.x - GRID);
      if (e.key === "ArrowRight") nx = Math.min(WIDTH - GRID, player.x + GRID);
      if (e.key === "ArrowUp") ny = Math.max(GRID, player.y - GRID);
      if (e.key === "ArrowDown") ny = Math.min(HEIGHT - GRID, player.y + GRID);
      setPlayer({ x: nx, y: ny });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [player, gameOver, showQuestion, victory]);

  useEffect(() => {
    if (gameOver || showQuestion || victory) return;
    const hit = obstacles.find((o) => Math.abs(o.x - player.x) < GRID / 2 && Math.abs(o.y - player.y) < GRID / 2);
    if (hit) {
      const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
      setCurrentQuestion({ ...q, obstacle: hit });
      setShowQuestion(true);
    }
  }, [player, obstacles, gameOver, showQuestion, victory]);

  function answer(idx) {
    if (!currentQuestion) return;
    const correct = idx === currentQuestion.a;
    setAnsweredCorrectly(correct);
    setShowQuestion(false);
    if (correct) {
      setScore((s) => s + 1);
      setObstacles((prev) => prev.filter((o) => o !== currentQuestion.obstacle));
      setCurrentQuestion(null);
    } else {
      setGameOver(true);
    }
  }

  function restart() {
    setPlayer({ x: GRID, y: GRID });
    setGameOver(false);
    setVictory(false);
    setScore(0);
    setAnsweredCorrectly(null);
    setObstacles([
      { x: GRID * 5, y: GRID * 2 },
      { x: GRID * 8, y: GRID * 3 },
      { x: GRID * 12, y: GRID * 1 },
      { x: GRID * 15, y: GRID * 3 },
      { x: GRID * 18, y: GRID * 2 },
    ]);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-sky-50 to-indigo-100">
      <div>
        <h1 className="text-2xl font-semibold mb-3 text-center">Jogo de Sobrevivência — Gramática em Ação</h1>
        <p className="text-sm text-gray-600 text-center mb-4">Use as setas do teclado para mover a personagem. Responda às perguntas para prosseguir.</p>

        {/* Aqui você continua com a renderização do jogo (canvas, personagem, obstáculos, perguntas, vitória/game over etc.) */}
      </div>
    </div>
  );
}
