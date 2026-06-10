export type Video = {
  id: string;
  title: string;
  durationLabel: string;
  views: number;
  uploadedLabel: string;
  notes?: string;
};

export const videos: Video[] = [
  {
    id: 'pX5O7cPvAfg',
    title: 'El texanito huapango',
    durationLabel: '2:10',
    views: 369,
    uploadedLabel: 'hace 5 meses',
    notes: 'huapango',
  },
  {
    id: 'zbxy-lYjNm4',
    title: 'Pupurrí Invasores',
    durationLabel: '3:41',
    views: 152,
    uploadedLabel: 'hace 6 meses',
    notes: 'popurrí Invasores de Nuevo León',
  },
  {
    id: 'EQY0n1_qJr8',
    title: 'Una vez más (en vivo)',
    durationLabel: '2:48',
    views: 79,
    uploadedLabel: 'hace 6 meses',
    notes: 'en vivo',
  },
  {
    id: 'KeUdby0kF9Q',
    title: 'Hoy la vi pasar',
    durationLabel: '3:19',
    views: 120,
    uploadedLabel: 'hace 6 meses',
  },
];

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const thumbnailUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
