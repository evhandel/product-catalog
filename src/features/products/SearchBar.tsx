import { useState } from 'react';
import { Input } from 'antd';
import Icon from '@ant-design/icons';
import { SearchIcon } from './icons/SearchIcon';
import styles from './SearchBar.module.css';

interface SearchBarProps {
    onSearch: (query: string) => void;
    loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
    const [value, setValue] = useState('');

    const handlePressEnter = () => {
        if (!loading) {
            onSearch(value);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        if (newValue === '') {
            onSearch('');
        }
    };

    return (
        <Input
            placeholder="Найти"
            prefix={<Icon component={SearchIcon} className={styles['searchIcon']} />}
            value={value}
            onChange={handleChange}
            onPressEnter={handlePressEnter}
            allowClear
            className={styles['search']}
        />
    );
}
