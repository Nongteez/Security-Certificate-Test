// Isolated, in-memory prototype state. No quiz storage or assessed exam integration.
export function shuffled(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createMatchingSession(bank, mode = 'practice', shuffleQuestions = false, random = Math.random) {
  return { mode, index: 0, questions: shuffleQuestions ? shuffled(bank, random) : [...bank],
    responses: Object.fromEntries(bank.map(q => [q.id, { placements: {}, submitted: false,
      order: shuffled(q.pairs.map(p => p.termId), random) }])) };
}

export function placeTerm(question, response, termId, targetId = null) {
  if (response.submitted || !question.pairs.some(p => p.termId === termId) ||
      (targetId !== null && !question.pairs.some(p => p.targetId === targetId))) return false;
  const previous = Object.keys(response.placements).find(id => response.placements[id] === termId);
  const displaced = targetId && response.placements[targetId];
  if (previous) delete response.placements[previous];
  if (targetId) response.placements[targetId] = termId;
  if (previous && displaced && displaced !== termId) response.placements[previous] = displaced;
  return true;
}

export function resetMatching(response) { response.placements = {}; response.submitted = false; }
export function pairScore(question, response) {
  return question.pairs.filter(p => response.placements[p.targetId] === p.termId).length;
}
export function submitMatching(question, response) {
  if (!question.pairs.every(p => question.pairs.some(term => term.termId === response.placements[p.targetId])) ||
      new Set(Object.values(response.placements)).size !== question.pairs.length) return false;
  response.submitted = true;
  return true;
}
export function matchingWrongQuestions(session) {
  if (!session || session.mode !== 'practice' || !Array.isArray(session.questions)) return [];
  return session.questions.filter(q => {
    const response = session.responses?.[q.id];
    return Boolean(response?.submitted) && pairScore(q, response) < q.pairs.length;
  });
}

export function matchingStats(session) {
  const questions = Array.isArray(session?.questions) ? session.questions : [];
  const totalQuestions = questions.length;
  const submittedQuestions = session?.mode === 'practice'
    ? questions.filter(q => Boolean(session.responses?.[q.id]?.submitted))
    : [];
  const completedQuestions = submittedQuestions.length;
  const unansweredQuestions = totalQuestions - completedQuestions;
  const totalPairs = questions.reduce((sum, q) => sum + q.pairs.length, 0);
  const submittedPairs = submittedQuestions.reduce((sum, q) => sum + q.pairs.length, 0);
  const correctPairs = submittedQuestions.reduce((sum, q) => sum + pairScore(q, session.responses[q.id]), 0);
  const incorrectPairs = submittedPairs - correctPairs;
  const unansweredPairs = totalPairs - submittedPairs;
  const percentage = totalPairs ? Math.round((correctPairs / totalPairs) * 100) : 0;
  const wrongQuestions = matchingWrongQuestions(session);
  return {
    totalQuestions,
    completedQuestions,
    unansweredQuestions,
    totalPairs,
    submittedPairs,
    correctPairs,
    incorrectPairs,
    unansweredPairs,
    percentage,
    wrongQuestions
  };
}

export function matchingSummary(session) {
  const { completedQuestions, correctPairs, totalPairs, percentage } = matchingStats(session);
  return { completed: completedQuestions, correct: correctPairs, total: totalPairs, percentage };
}
