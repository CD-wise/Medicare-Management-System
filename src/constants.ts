import { TestCatalogItem, UserRole } from './types';

export const MOCK_TEST_CATALOG: TestCatalogItem[] = [
  {
    id: 't1',
    name: 'Full Blood Count (FBC)',
    code: 'HEM001',
    category: 'Hematology',
    price: 45.0,
    unit: 'cells/mcL',
    referenceRange: '4.5-11.0 k/uL',
    tat: '4 hours'
  },
  {
    id: 't2',
    name: 'Lipid Profile',
    code: 'BIO002',
    category: 'Biochemistry',
    price: 65.0,
    unit: 'mg/dL',
    referenceRange: 'Cholesterol < 200 mg/dL',
    tat: '6 hours'
  },
  {
    id: 't3',
    name: 'Blood Glucose (Fasting)',
    code: 'BIO003',
    category: 'Biochemistry',
    price: 20.0,
    unit: 'mg/dL',
    referenceRange: '70-100 mg/dL',
    tat: '2 hours'
  },
  {
    id: 't4',
    name: 'Malaria Parasite (MP)',
    code: 'MIC004',
    category: 'Microbiology',
    price: 15.0,
    unit: 'Positive/Negative',
    referenceRange: 'Negative',
    tat: '1 hour'
  }
];

export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.j@mlms.com',
    role: UserRole.DOCTOR,
    department: 'Cardiology'
  },
  {
    id: 'u2',
    name: 'John Staff',
    email: 'john.s@mlms.com',
    role: UserRole.LAB_SCIENTIST,
    department: 'Hematology'
  }
];
