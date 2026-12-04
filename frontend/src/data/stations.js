export const initialStations = [
  {
    id: 1,
    name: 'Station 1',
    location: 'Lobby Gedung 10',
    temperature: 20,
    ph: 7.2,
    tds: 145,
    turbidity: 1.1,
    measuredAt: '30 November 2026, 13.00',
    status: 'Memenuhi',
  },
  {
    id: 2,
    name: 'Station 2',
    location: 'Lantai Semi Basement',
    temperature: 26,
    ph: 7.0,
    tds: 120,
    turbidity: 0.8,
    measuredAt: '29 November 2026, 10.00',
    status: 'Tidak Memenuhi',
  },
]

export const emptyStationForm = {
  name: '',
  location: '',
}
