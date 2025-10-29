import { StudentsTable } from "../components/exportComponents";

export default function Home() {
    async function updateStudents(id: any) {
        try {
        const body = {
            "name": "Student 10 edited",
            "class_name": "X RPL 2",
            "major": "Rekayasa Perangkat Lunak",
        }

        const response = await fetch(`/api/students?id=${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body)
        })
        const result: any = response.body

        if(result?.['is_success']) {
            alert('update student success') // lebih bagus klu pakai toast atau ui notification lainnya
        }
        } catch (err) {
        console.log(err)
        }
    }

    async function removeStudents(id: any) {
        try {
        const body = {
            "name": "Student 10 edited",
            "class_name": "X RPL 2",
            "major": "Rekayasa Perangkat Lunak",
            "status": "inactive"
        }

        const response = await fetch(`/api/students?id=${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body)
        })
        const result: any = response.body

        if(result?.['is_success']) {
            alert('update student success') // lebih bagus klu pakai toast atau ui notification lainnya
        }
        } catch (err) {
        console.log(err)
        }
    }

    return (
        <>
            <StudentsTable />
        </>
    );
}
