type Student = {
  id: string;
  name: string;
  nis: string; 
  class: string;
  major: string;
}

type NewStudentData = {
  name: string;
  nis: string;
  class: string;
  major: string;
}

export type { Student, NewStudentData }