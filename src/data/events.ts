export type MachaEvent = {
  id: string
  name: string
  dateLabel: string
  timeLabel: string
  location: string
}

export const events: MachaEvent[] = [
  {
    id: 'alma-bazar',
    name: 'AlMa Bazar',
    dateLabel: '15 y 16 de agosto',
    timeLabel: '10:00 am – 5:30 pm',
    location: 'Deportivo Alfredo del Mazo, Jardines de Santa Clara, Ecatepec de Morelos',
  },
  {
    id: 'lucha-y-bazar',
    name: 'Lucha y Bazar',
    dateLabel: '22 y 23 de agosto',
    timeLabel: '10:00 am – 6:00 pm',
    location: 'Salón Alfaya, esquina Blvd. Tonatiuh y Av. Quinto Sol, Cd. Azteca 1ª sección',
  },
]
