import { Student } from "@/utils/Types";
import { Table, Tag, Spin } from "antd"

type TableComponentsTypes = {
    students: Student[],
    loading: boolean
}

function TableComponents({ students, loading }: TableComponentsTypes) {
    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            width: '30%',
        },
        {
            title: 'NIS (Student ID)',
            dataIndex: 'nis',
            key: 'nis',
            width: '20%',
            render: (nis: string) => <Tag color="blue">{nis}</Tag>,
        },
        {
            title: 'Class',
            dataIndex: 'class_name',
            key: 'class_name',
            width: '20%',
            render: (text: string) => <Tag color="geekblue">{text}</Tag>
        },
        {
            title: 'Major',
            dataIndex: 'major',
            key: 'major',
            width: '30%',
            render: (major: string) => {
                let color = major === 'IPA' ? 'green' : major === 'IPS' ? 'volcano' : 'purple';
                return <Tag color={color}>{major.toUpperCase()}</Tag>;
            },
        },
    ];

    return (
        <div>
            <Table<Student>
                columns={columns}
                dataSource={students}
                rowKey="id"
                loading={{ indicator: <Spin />, spinning: loading }}
                pagination={{ pageSize: 5 }}
                className="rounded-lg shadow-inner overflow-hidden"
                scroll={{ x: 'max-content' }}
            />
        </div>
    )
}

export default TableComponents
