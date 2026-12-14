// Mock patient shown on the EMR page. Not a real person.
export const patient = {
  hn: 'HN-000123',
  name: 'นายสมชาย ใจดี',
  gender: 'ชาย',
  birthDate: '1979-03-15',
  bloodGroup: 'O',
  rights: 'บัตรทอง (UC)',
  chronicDiseases: ['เบาหวานชนิดที่ 2', 'ความดันโลหิตสูง'],
  drugAllergies: ['Penicillin', 'Aspirin'],
  foodAllergies: ['อาหารทะเล'],
  vitalSigns: {
    measuredAt: '14/12/2569 09:30',
    items: [
      { label: 'BP', value: '135/85', unit: 'mmHg' },
      { label: 'HR', value: '82', unit: 'bpm' },
      { label: 'RR', value: '18', unit: '/min' },
      { label: 'Temp', value: '36.8', unit: '°C' },
      { label: 'SpO₂', value: '98', unit: '%' },
      { label: 'BW', value: '72', unit: 'kg' },
      { label: 'Height', value: '170', unit: 'cm' },
      { label: 'BMI', value: '24.9', unit: '' },
    ],
  },
}
