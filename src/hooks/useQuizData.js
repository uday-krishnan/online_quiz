import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { quizApi, questionApi, attemptApi } from '../api';
import toast from 'react-hot-toast';

// ── Quiz hooks ────────────────────────────────────────────────────
export function useQuizzes() {
  return useQuery({
    queryKey: ['quizzes'],
    queryFn: () => quizApi.getAll().then((r) => r.data),
    staleTime: 30_000,
  });
}

export function useQuiz(id) {
  return useQuery({
    queryKey: ['quiz', String(id)],
    queryFn: () => quizApi.getById(id).then((r) => r.data),
    enabled: !!id,
    staleTime: 30_000,
  });
}

export function useCreateQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => quizApi.create(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Quiz created successfully!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create quiz'),
  });
}

export function useUpdateQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => quizApi.update(id, data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Quiz updated!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update quiz'),
  });
}

export function useDeleteQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => quizApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Quiz deleted!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete quiz'),
  });
}

// ── Question hooks ────────────────────────────────────────────────
export function useQuestions(quizId) {
  return useQuery({
    queryKey: ['questions', String(quizId)],
    queryFn: () => questionApi.getByQuiz(quizId).then((r) => r.data),
    enabled: !!quizId,
    staleTime: 30_000,
  });
}

export function useAddQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => questionApi.add(data).then((r) => r.data),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['questions', String(vars.quizId)] });
      qc.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Question added!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to add question'),
  });
}

export function useUpdateQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => questionApi.update(id, data).then((r) => r.data),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['questions', String(vars.quizId)] });
      toast.success('Question updated!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update question'),
  });
}

export function useDeleteQuestion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, quizId }) => questionApi.delete(id).then(() => ({ quizId })),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['questions', String(vars.quizId)] });
      qc.invalidateQueries({ queryKey: ['quizzes'] });
      toast.success('Question deleted!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete question'),
  });
}

// ── Attempt & History hooks ───────────────────────────────────────
export function useUserAttempts() {
  return useQuery({
    queryKey: ['my-attempts'],
    queryFn: () => attemptApi.getMyHistory().then((r) => r.data),
    staleTime: 30_000,
  });
}

export function useLeaderboard() {
  return useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => attemptApi.getLeaderboard().then((r) => r.data),
    staleTime: 60_000,
  });
}

export function useSubmitQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => attemptApi.submit(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-attempts'] });
      qc.invalidateQueries({ queryKey: ['leaderboard'] });
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to submit quiz'),
  });
}
