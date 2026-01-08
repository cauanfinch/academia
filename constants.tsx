
import { Workout, HistoryEntry, DailyTask, MonthlyChallenge, Mission } from './types';

export const MOCK_TASKS: DailyTask[] = [
  { id: 't1', label: 'Beber 3L de Água', completed: true, type: 'water' },
  { id: 't2', label: '10.000 Passos', completed: false, type: 'steps' },
  { id: 't3', label: 'Sessão de Treino', completed: true, type: 'workout' },
  { id: 't4', label: 'Mobilidade Matinal', completed: false, type: 'mobility' },
];

export const SPECIAL_MISSIONS: Mission[] = [
  // ÉPICAS & LENDÁRIAS (QUEST BOARD)
  { id: 'spec_1', title: 'Predador da Madrugada', description: 'Finalize um treino completo antes das 06:30 AM.', xp: 600, type: 'epic', difficulty: 'HARD', progress: 0, target: 1, completed: false, iconType: 'flame' },
  { id: 'spec_2', title: 'Ciborgue de Ferro', description: 'Mova um volume total de 8.000kg em uma única sessão.', xp: 1500, type: 'legendary', difficulty: 'INSANE', progress: 0, target: 1, completed: false, iconType: 'bolt' },
  { id: 'spec_3', title: 'Bio-Shield Protocol', description: 'Exposição solar matinal + banho frio por 5 dias seguidos.', xp: 900, type: 'bio', difficulty: 'HARD', progress: 0, target: 5, completed: false, iconType: 'shield' },
  { id: 'spec_4', title: 'Monarca da Hidratação', description: 'Bata sua meta de água (4L+) antes das 15:00 PM por 3 dias.', xp: 400, type: 'daily', difficulty: 'EASY', progress: 0, target: 3, completed: false, iconType: 'target' },
  { id: 'spec_5', title: 'Zen de Aço', description: 'Sessão de 20min de meditação profunda após treino de pernas.', xp: 700, type: 'epic', difficulty: 'HARD', progress: 0, target: 1, completed: false, iconType: 'bolt' },
  { id: 'spec_6', title: 'Mestre da Calistenia', description: 'Realize 100 flexões totais em um único dia.', xp: 550, type: 'daily', difficulty: 'HARD', progress: 0, target: 1, completed: false, iconType: 'flame' },
  { id: 'spec_7', title: 'Arquiteto do Sono', description: 'Dormir 8h por 7 dias seguidos com 0% de luz azul pós 22h.', xp: 1200, type: 'legendary', difficulty: 'HARD', progress: 0, target: 7, completed: false, iconType: 'shield' },
  { id: 'spec_8', title: 'Guerreiro de Final de Semana', description: 'Realizar um treino de 90min no sábado e domingo.', xp: 800, type: 'epic', difficulty: 'HARD', progress: 0, target: 2, completed: false, iconType: 'flame' },
  { id: 'spec_9', title: 'Foco Inabalável', description: 'Completar 3 sessões de treino em modo avião (sem música/celular).', xp: 650, type: 'epic', difficulty: 'HARD', progress: 0, target: 3, completed: false, iconType: 'target' },
  { id: 'spec_10', title: 'Mestre da Isometria', description: 'Acumular 10 minutos de prancha ao longo da semana.', xp: 500, type: 'bio', difficulty: 'HARD', progress: 0, target: 10, completed: false, iconType: 'bolt' },
  
  // 30 PROTOCOLOS DIÁRIOS (DESAFIO DIÁRIO MENSAL)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `daily_proto_${i + 1}`,
    title: `Desafio Diário #${i + 1}`,
    description: [
      'Realizar 5min de respiração profunda ao acordar.',
      'Ler 10 páginas de um livro sobre saúde ou performance.',
      'Substituir o elevador pelas escadas em todos os momentos hoje.',
      'Preparar sua própria refeição pós-treino com 30g+ de proteína.',
      'Fazer 2min de prancha isométrica antes do banho.',
      'Agradecer por 3 pequenas vitórias do dia.',
      'Eliminar o açúcar do café por 24 horas.',
      'Caminhar 20min em ritmo acelerado após o almoço.',
      'Realizar 15 reps de agachamento a cada 2h sentado.',
      'Dormir sem o celular ao lado da cama.',
      'Consumir 1 fruta cítrica rica em Vitamina C.',
      'Organizar sua roupa de treino na noite anterior.',
      'Realizar um "Mindful Walk" de 10min sem fones de ouvido.',
      'Adicionar uma porção extra de folhas verdes no jantar.',
      'Beber 500ml de água logo ao abrir os olhos.',
      'Executar 20 burpees no menor tempo possível.',
      'Fazer um alongamento dinâmico para os ombros.',
      'Evitar cafeína após as 14:00 PM.',
      'Realizar 30min de atividade física ao ar livre.',
      'Comer uma fonte de gordura boa (abacate/nozes) hoje.',
      'Limpar seu espaço de treino/bolsa da academia.',
      'Anotar suas cargas no app logo após cada série.',
      'Realizar 1min de suspensão na barra fixa.',
      'Tentar uma nova variação de um exercício base.',
      'Focar 100% na contração muscular (Mind-Muscle Connection).',
      'Fazer 50 polichinelos ao meio-dia.',
      'Beber um chá relaxante (camomila/erva-cidreira) à noite.',
      'Não usar redes sociais na primeira hora do dia.',
      'Executar uma rotina de 5min para mobilidade de punho.',
      'Planejar os treinos da próxima semana.'
    ][i % 30],
    xp: 150,
    type: 'daily' as const,
    difficulty: 'EASY' as const,
    progress: 0,
    target: 1,
    completed: false,
    iconType: 'target' as const
  }))
];

export const VIBE_30_CHALLENGES: MonthlyChallenge[] = [
  { day: 1, title: 'Marco Zero', description: 'Realize uma avaliação física completa e fotos de progresso.', xp: 100, category: 'discipline' },
  { day: 2, title: 'Ignition', description: 'Primeiro treino com foco 100% na cadência (3s descida).', xp: 200, category: 'strength' },
  { day: 3, title: 'Alquimia da Água', description: 'Beber 4L de água e zerar ultraprocessados.', xp: 150, category: 'bio' },
  { day: 4, title: 'Mobilidade Total', description: '15min de flow para quadril e tornozelos.', xp: 180, category: 'recovery' },
  { day: 5, title: 'Despertar Alpha', description: 'Treinar antes das 07:00 AM.', xp: 300, category: 'discipline' },
  { day: 6, title: 'Sobrecarga Progressiva', description: 'Aumente a carga em todos os exercícios compostos em 1kg.', xp: 250, category: 'strength' },
  { day: 7, title: 'Banho de Choque', description: 'Ducha fria de 2min após o treino.', xp: 200, category: 'bio' },
  { day: 8, title: 'Foco Absoluto', description: 'Treino sem celular (modo avião por 60min).', xp: 220, category: 'discipline' },
  { day: 9, title: 'Core de Aço', description: 'Sessão extra de 10min focado em estabilidade central.', xp: 190, category: 'strength' },
  { day: 10, title: 'Reset de Ciclo', description: 'Dormir 8h completas com quarto em blackout.', xp: 300, category: 'recovery' },
  { day: 11, title: 'Peak Volume', description: 'Mover mais de 5.000kg no volume total da sessão.', xp: 400, category: 'strength' },
  { day: 12, title: 'Sol & Vitamina D', description: '15min de sol direto (sem protetor) antes das 10h.', xp: 150, category: 'bio' },
  { day: 13, title: 'Sprint Final', description: 'Finalizar o treino com 5min de HIIT explosivo.', xp: 280, category: 'strength' },
  { day: 14, title: 'Silêncio Mental', description: '10min de meditação profunda pós-treino.', xp: 200, category: 'recovery' },
  { day: 15, title: 'Meio de Caminho', description: 'Repetir o treino do Dia 02 com +5% de carga.', xp: 500, category: 'discipline' },
  { day: 16, title: 'Perna de Titã', description: 'Treino de membros inferiores com foco em agachamento.', xp: 350, category: 'strength' },
  { day: 17, title: 'Protocolo Anti-Inflamação', description: 'Consumir 500g de vegetais verdes hoje.', xp: 180, category: 'bio' },
  { day: 18, title: 'Amplitude Máxima', description: 'Tocar o peito na barra em todas as flexões/supinos.', xp: 220, category: 'strength' },
  { day: 19, title: 'Desconexão Total', description: 'Sem redes sociais das 20h até acordar amanhã.', xp: 300, category: 'discipline' },
  { day: 20, title: 'Bio-Sincronia', description: 'Sincronizar batimentos cardíacos com a respiração por 5min.', xp: 250, category: 'bio' },
  { day: 21, title: 'Série de Falha', description: 'Levar a última série de cada exercício até a falha técnica.', xp: 400, category: 'strength' },
  { day: 22, title: 'Resistência Mental', description: 'Fazer 1 repetição a mais do que você acha que consegue.', xp: 300, category: 'discipline' },
  { day: 23, title: 'Caminhada Bio', description: '8.000 passos em ambiente natural (parque/grama).', xp: 200, category: 'bio' },
  { day: 24, title: 'Recuperação Ativa', description: 'Natação ou caminhada leve por 30min.', xp: 150, category: 'recovery' },
  { day: 25, title: 'Força Bruta', description: 'Bater seu recorde pessoal (PR) em 1 exercício.', xp: 600, category: 'strength' },
  { day: 26, title: 'Jejum Metabólico', description: 'Janela de 14h de jejum para otimizar autofagia.', xp: 350, category: 'bio' },
  { day: 27, title: 'Escultor de Músculos', description: 'Treino de isolamento (pump máximo) com repetições altas.', xp: 280, category: 'strength' },
  { day: 28, title: 'Sono de Elite', description: 'Uso de magnésio e chá relaxante antes de dormir.', xp: 200, category: 'recovery' },
  { day: 29, title: 'Gratidão Atleta', description: 'Listar 3 evoluções físicas deste mês.', xp: 150, category: 'discipline' },
  { day: 30, title: 'Ascensão Alpha', description: 'Treino épico de comemoração (90 minutos).', xp: 1000, category: 'strength' },
];

export const MOCK_WORKOUTS: Workout[] = [
  {
    id: '1',
    name: 'Full Body Explosivo',
    category: 'home',
    level: 'intermediario',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    exercises: [
      { id: 'e1', name: 'Agachamento Livre', description: 'Mantenha as costas eretas.', muscles: ['Quadríceps', 'Glúteos'], sets: '3', reps: '15', rest: '60s' },
      { id: 'e2', name: 'Flexão de Braços', description: 'Corpo alinhado como uma prancha.', muscles: ['Peitoral', 'Tríceps'], sets: '3', reps: 'MAX', rest: '45s' }
    ]
  },
  {
    id: '2',
    name: 'Superior Foco Hipertrofia',
    category: 'gym',
    level: 'avancado',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    exercises: [
      { id: 'e3', name: 'Supino Reto', description: 'Controle a descida até o peito.', muscles: ['Peito', 'Ombros'], sets: '4', reps: '10', rest: '90s' },
      { id: 'e4', name: 'Remada Curvada', description: 'Mantenha o core ativado.', muscles: ['Costas', 'Bíceps'], sets: '4', reps: '12', rest: '90s' }
    ]
  }
];

export const MOCK_HISTORY: HistoryEntry[] = [
  {
    id: 'h1',
    date: '2023-11-15',
    workoutName: 'Superior Foco Hipertrofia',
    duration: '58 min',
    category: 'gym',
    caloriesBurned: 420
  }
];
