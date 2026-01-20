import React, { useState } from 'react';
import { Table, Button, Input, Space, Card, Tag  } from 'antd';
import type {TableColumnsType} from 'antd';

interface User {
    key: string;
    name: string;
    role: string;
    time: string;
}

const App: React.FC = () => {
    // 1. 原始数据源
    const [userList, setUserList] = useState<User[]>([
        { key: '1', name: 'Java大神', role: '后端开发', time: '2025-01-15' },
        { key: '2', name: 'Gemini Enterprise', role: 'AI 助手', time: '2026-11-23' },
    ]);

    // 2. 新增：搜索关键词的状态
    const [searchText, setSearchText] = useState('');
    const [inputValue, setInputValue] = useState('');

    // 3. 【核心点】计算过滤后的数据 (类似于 Java 的 stream().filter())
    // 只要 userList 或 searchText 发生变化，这段逻辑就会重新执行
    const filteredData = userList.filter(user =>
        user.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const handleAddUser = () => {
        if (!inputValue) return;
        const newUser: User = {
            key: Date.now().toString(),
            name: inputValue,
            role: '新成员',
            time: new Date().toLocaleString(),
        };
        setUserList([...userList, newUser]);
        setInputValue('');
    };

    const handleDelete = (key: string) => {
        setUserList(userList.filter(user => user.key !== key));
    };

    const columns: TableColumnsType<User> = [
        { title: '姓名', dataIndex: 'name', key: 'name' },
        {
            title: '角色',
            dataIndex: 'role',
            key: 'role',
            render: (text: string) => <Tag color="blue">{text}</Tag>
        },
        { title: '时间', dataIndex: 'time', key: 'time' },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Button danger onClick={() => handleDelete(record.key)}>删除</Button>
            ),
        },
    ];

    return (
        <div style={{ padding: '40px', background: '#f0f2f5', minHeight: '100vh' }}>
            <Card title="用户管理系统 (搜索版)" style={{ maxWidth: 800, margin: '0 auto' }}>

                {/* 搜索栏和添加栏 */}
                <Space direction="vertical" style={{ width: '100%', marginBottom: 16 }}>
                    <Space>
                        <Input.Search
                            placeholder="搜索用户姓名..."
                            allowClear
                            enterButton="搜索"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)} // 实时搜索
                            onSearch={(value) => setSearchText(value)}      // 点击搜索按钮触发
                            style={{ width: 300 }}
                        />
                    </Space>

                    <Space>
                        <Input
                            placeholder="新用户姓名"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                        <Button type="primary" onClick={handleAddUser}>添加用户</Button>
                    </Space>
                </Space>

                {/* 注意：这里的 dataSource 改成了 filteredData */}
                <Table
                    dataSource={filteredData}
                    columns={columns}
                    pagination={{ pageSize: 5 }}
                />
            </Card>
        </div>
    );
};

export default App;
